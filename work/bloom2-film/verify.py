"""Decode every frame, compare against a separate rendering and test audio alignment.
Run after 'node work/bloom2-film/reference.mjs'. Outputs contain only technical data.
"""
from __future__ import annotations
from pathlib import Path
import argparse, hashlib, json, math, struct, subprocess, time
import av
import numpy as np
import cv2
import imageio_ffmpeg
from scipy.signal import correlate

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
TEMP=ROOT/'_temp'/'bloom2-film'
DEL=ROOT/'delivery'
FILES={'uhd': DEL/'在场证明（第二版） - world.execute(me).mp4',
       'hd': DEL/'放映备份'/'在场证明（第二版） - 1080p60.mp4'}
SIZES={'uhd':(3840,2160),'hd':(1920,1080)}
CHECKS={'source':'96afcd6fd530745a66a5c5110d6a1a10dfc5c0286fad2a29701bfd6d2c39923e',
        'music':'028ea8b1cf10c5faeca6ff4b2f6acbe3bd0926a5c2c045e7893857d505dbad61',
        'print':'bd0104501d1b436dc7ea8bfd7d5bc1ea84adcfa6498f829bd2b31194f813b603'}
HZ=44100
FPS=60
LEAD=138
PRE=LEAD*(HZ//FPS)
COUNT=12879
SRC=ROOT/'inputs'/'song.mp3'
FF=imageio_ffmpeg.get_ffmpeg_exe()
cv2.setNumThreads(2)

def sha(p):
    with p.open('rb') as stream:
        return hashlib.file_digest(stream,'sha256').hexdigest()

def read(p):
    return json.loads(p.read_text(encoding='utf-8-sig'))

def atoms(path):
    order=[]
    with path.open('rb') as f:
        while f.tell()<path.stat().st_size:
            base=f.tell()
            length,name=struct.unpack('>I4s', f.read(8))
            if length==1:
                length=struct.unpack('>Q',f.read(8))[0]
            assert length>=8
            order.append(name.decode())
            f.seek(base+length)
        assert f.tell()==path.stat().st_size
    assert order.index('moov') < order.index('mdat')
    return order

def pcm(path):
    args=[FF,'-v','error','-xerror','-nostdin','-i',str(path),'-map','0:a:0',
          '-ac','2','-ar',str(HZ),'-f','f32le','pipe:1']
    return np.frombuffer(subprocess.check_output(args),dtype='<f4').reshape(-1,2)

def sound(path,ref,count):
    data=pcm(path)
    assert data.shape[1]==ref.shape[1]==2 and len(ref)==9364655
    expected=count*(HZ//FPS)
    assert abs(len(data)-expected)<1025, (len(data),expected)
    a=ref[:expected-PRE]
    b=data[PRE:expected]
    assert np.isfinite(b).all() and len(a)==len(b)
    leading=float(np.abs(data[:PRE-2048]).max())
    assert leading<2.e-5
    ends=[.2,1.5,7.0,24.78,40.67,58.55,68.30,84.67,86.63,102.78,110.6,125.42,132.8,148.,162.6,174.,182.54,197.,203.44,207.46]
    # At every join, include audio from both sides of the boundary in one window.
    times=sorted(set([round(q+.0,5) for q in ends]+
                     [float(n)/FPS-LEAD/FPS-.5 for n in range(960,count,960)]))
    n=HZ
    pad=4096
    pairs=[]
    for t in times:
        i=round(t*HZ)
        if i+n+pad>len(a):continue
        result=[]
        for c in [0,1]:
            x=a[i:i+n,c].astype('f8')
            y=b[i-pad:i+n+pad,c].astype('f8')
            cor=correlate(y,x,mode='valid',method='fft')
            j=int(cor.argmax())
            val=float(cor[j]/np.sqrt((x*x).sum()*(y[j:j+n]**2).sum()))
            result.append((j-pad,round(val,7)))
        pairs.append(dict(song_sec=round(t,5),delay_samples=[p[0] for p in result],
                          correlation=[p[1] for p in result]))
    assert pairs
    lag=max(abs(t) for p in pairs for t in p['delay_samples'])
    quality=min(t for p in pairs for t in p['correlation'])
    print('AAC',len(pairs),'stereo windows. Max lag',lag,'samples. Lowest corr.',quality,flush=True)
    assert lag<=1 and quality>.98
    tail=float(np.abs(data[expected-2*HZ:expected]).max()) if count==COUNT else None
    assert tail is None or tail<.0002
    return dict(decoded_samples=len(data),source_samples=len(ref),lead_samples=PRE,expected_samples=expected,
                leading_silence_max=leading,last_two_seconds_max=tail,
                max_lag_samples=lag,min_correlation=quality,windows=pairs)

def compare(luma,n):
    # Compare the decoded video plane against a 4K render accessed in a different order.
    # Use 240x135 regional averages to avoid measuring JPEG subpixel edge ringing.
    picture=np.fromfile(TEMP/'references'/(str(n)+'.jpg'),np.uint8)
    shot=cv2.imdecode(picture,cv2.IMREAD_COLOR)
    assert shot.shape==(540,960,3)
    ref=cv2.resize(shot,(240,135),interpolation=cv2.INTER_AREA).astype('float32')
    target=(ref[:,:,0]*.0722+ref[:,:,1]*.7152+ref[:,:,2]*.2126)*(219/255)+16
    decoded=cv2.resize(luma,(240,135),interpolation=cv2.INTER_AREA).astype('float32')
    delta=target-decoded
    mae=float(np.abs(delta).mean())
    rmse=float(np.sqrt((delta**2).mean()))
    psnr=20*math.log10(219/max(rmse,1.e-6))
    return dict(frame=n,mean_abs_error=round(mae,3),mean_luma_psnr=round(psnr,3))

def picture_checks(path,variant,idx,count,start=0,segment=False):
    with av.open(str(path)) as film:
        assert len(film.streams.video)==1 and len(film.streams.audio)==int(not segment)
        if not segment:
            assert 'C97FA256' in film.metadata.get('comment','')
        v=film.streams.video[0]
        c=v.codec_context
        c.thread_type='AUTO'
        c.thread_count=8
        assert v.start_time==0 and v.frames==count
        assert c.name=='h264' and c.profile=='High' and c.format.name=='yuv420p'
        assert (c.width,c.height)==SIZES[variant]
        assert (c.colorspace,c.color_range,c.color_primaries,c.color_trc)==(1,1,1,1)
        assert v.average_rate==FPS and v.duration*v.time_base*FPS==count
        report=dict(codec=c.name,format=c.format.name,profile=c.profile,width=c.width,height=c.height,
                    colors='BT.709 limited',fps=FPS,bitrate=c.bit_rate,duration=float(v.duration*v.time_base))
        if not segment:
            a=film.streams.audio[0]
            assert a.start_time==0 and a.codec_context.name=='aac'
            assert a.codec_context.sample_rate==HZ and a.codec_context.channels==2
            span=float(a.duration*a.time_base)
            assert abs(span-report['duration'])<1/FPS
            report.update(sound_codec='aac',sample_rate=HZ,channels=2,sound_bitrate=a.codec_context.bit_rate,
                          audio_duration=span,end_delta_ms=round(1000*(span-report['duration']),6))
        step=c.width//240
        previous=None
        n=0
        black=[];white=[];flat=[];replicas=[];freeze=[]
        psnr=[];joins=[];keys=[];rep=0
        least_spread=256.;least_change=256.;dark=256.;light=0.;max_error=0.
        for frame in film.decode(video=0):
            assert not frame.is_corrupt and (frame.width,frame.height)==SIZES[variant]
            max_error=max(max_error,abs(frame.time-n/FPS))
            assert frame.pts*frame.time_base*FPS==n, (n,frame.time)
            i=start+n
            if frame.key_frame:keys.append(i)
            if i%960==0:
                assert frame.key_frame, ('missing sync sample',i)
            plane=frame.planes[0]
            luma=np.ndarray((c.height,c.width),np.uint8,buffer=plane,strides=(plane.line_size,1))
            if i in idx:psnr.append(compare(luma,i))
            sample=luma[::step,::step].astype(np.int16)
            if sample.max()<23:black.append(i)
            if sample.min()>228:white.append(i)
            spread=float(sample.std())
            level=float(sample.mean())
            if spread<2:flat.append(i)
            least_spread=min(least_spread,spread)
            dark=min(level,dark);light=max(level,light)
            if previous is not None:
                d=np.abs(sample-previous)
                change=float(d.mean())
                if i%960==0:joins.append([i,round(change,4)])
                least_change=min(least_change,change)
                if not d.any():replicas.append(i)
                rep=rep+1 if change<.22 else 0
                if rep==FPS//2:freeze.append(i-rep+1)
            previous=sample
            n+=1
            if n%2400==0: print(variant,'decoded',n,'of',count,flush=True)
        assert n==count and max_error<1.e-6 and keys[0]==start
        assert len(psnr)==sum(start<=t<start+count for t in idx)
        worst=min(psnr,key=lambda p:p['mean_luma_psnr']) if psnr else None
        gop=max(b-a for a,b in zip(keys,keys[1:]+[start+n]))
        report.update(decoded=n,max_pts_error_ms=round(max_error*1000,7),max_gop=gop,
               lowest_contrast=round(least_spread,4),luminance_range=[round(dark,3),round(light,3)],
               smallest_motion=round(least_change,4),black=black,white=white,flat=flat,
               repeated=replicas,freeze=freeze,joins=joins,comparisons=psnr)
        print(variant,'start',start,'frames',n,'black / white / flat',len(black),len(white),len(flat),
              'repeated',len(replicas),'freezes',len(freeze),'max GOP',gop,'worst match',worst,flush=True)
        if black or white or flat or replicas or freeze:
            print('Inspect',black[:8],white[:8],flat[:8],replicas[:8],freeze[:8],flush=True)
        report['ok']=(not (black or white or freeze or replicas) and gop<=120 and
                       (not worst or worst['mean_luma_psnr']>=32))
        return report

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--sample',action='store_true')
    ap.add_argument('--parts',type=int,nargs='+',help='Test completed 16 s segments by start frame.')
    ap.add_argument('--variant',choices=['hd','uhd','both'],default='both')
    ap.add_argument('--published',action='store_true')
    args=ap.parse_args()
    name='sample' if args.sample else 'master'
    folder=TEMP/name
    count=240 if args.sample else COUNT
    pic=read(TEMP/'references'/(name+'.json'))
    markers=set(pic['idx'])
    assert pic['tag']=='C97FA256'
    assert sha(DEL/'在场证明（第二版） - world.execute(me).html')==CHECKS['source']
    assert sha(SRC)==CHECKS['music']
    assert sha(folder/'flower.svg')==sha(DEL/'在场证明（第二版） - C97FA256.svg')==CHECKS['print']
    assert len(read(folder/'trajectory.json'))==266
    if not args.parts:
        master=read(folder/'manifest.json')
        assert master['render']==pic['source'] and master['meta']['tag']==pic['tag']
        assert master['count']==count
        assert master['meta']['lead']==LEAD/FPS and master['meta']['lobes']==7
        assert master['meta']['frames']==COUNT
        ref=pcm(SRC)
        if not args.sample:
            for event in master.get('reconnects',[]):
                assert event['frame'] in markers, ('Need reference.mjs '+str(event['frame']))
    variants=['hd','uhd'] if args.variant=='both' else [args.variant]
    for variant in variants:
        if args.parts:
            for start in args.parts:
                part=read(folder/f'{start:05d}.ok.json')
                path=folder/f'{start:05d}-{variant}.mp4'
                assert sha(path)==part['a' if variant=='uhd' else 'b']
                assert pic['source']==part['source'] and start==part['start']
                result=picture_checks(path,variant,markers,part['end']-start,start,True)
                (TEMP/f'{start:05d}-{variant}-qa.json').write_text(json.dumps(result,indent=2),encoding='utf8')
                assert result['ok']
            continue
        tic=time.monotonic()
        path=FILES[variant] if args.published else folder/(name+'-'+variant+'.mp4')
        size=path.stat().st_size
        assert size==next(x['bytes'] for x in master['outputs'] if x['file'].endswith('-'+variant+'.mp4'))
        report=dict(file=FILES[variant].name if not args.sample else path.name,bytes=size,sha256=sha(path),
                    atoms=atoms(path),sources=CHECKS,visitor=pic['tag'],renderer=pic['engine'],
                    stroke_sha256=sha(folder/'trajectory.json'))
        print(path.name,round(size/1e6,1),'MB',report['sha256'],flush=True)
        report['audio']=sound(path,ref,count)
        report['video']=picture_checks(path,variant,markers,count)
        report['ok']=report['video']['ok']
        dest=TEMP/(name+'-'+variant+'-check.json')
        dest.write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
        print('elapsed',round(time.monotonic()-tic,2),'seconds',flush=True)
        assert report['ok']
if __name__=='__main__':
    main()

