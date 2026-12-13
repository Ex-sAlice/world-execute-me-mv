"""Measure the supplied recording directly. Five envelopes + onset, every 10 ms.
The tiny numbers modulate the geometry but never make editorial decisions.
"""
import numpy as np, soundfile as sf
from pathlib import Path
root=Path(__file__).resolve().parent
s,r=sf.read(root.parent/'inputs/song.mp3',always_2d=True,dtype='float32')
assert len(s)==9364655 and r==44100
x=s.mean(1);hop=441;n=2048
def stft(v):
    sample=np.lib.stride_tricks.sliding_window_view(np.pad(v,(n//2,n//2)),n)[::hop]
    w=np.hanning(n).astype('f4')
    return np.concatenate([abs(np.fft.rfft(block*w,axis=1)).astype('f4') for block in np.array_split(sample,44)])
y=stft(x)
z=stft((s[:,0]-s[:,1])*.5)
fq=np.arange(n//2+1)*r/n
def band(a,b,c):
    d=a[:,(fq>=b)&(fq<c)]
    return np.mean(d*d,axis=1)**.5
dy=np.log1p(.73*y[:,2:558])
hit=np.maximum(0,np.diff(dy,axis=0,prepend=dy[:1])).mean(1)
voice=np.maximum(0,y-z*.82)
data=[band(y,32,123),band(y,125,436),band(voice,480,3380),band(y,4000,12100),band(z,50,8900),hit]
def env(d):
    d=np.clip(d/np.quantile(d,.994),0,1)
    q=d.copy()
    for j in range(1,len(q)):q[j]=max(q[j],q[j-1]*.831)
    return np.rint(63*q).astype('i4')
alphabet='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz+-'
ready=np.stack([env(d) for d in data],axis=1)
stream=''.join(alphabet[j] for j in ready.flat)
(root/'envelopes.js').write_text('// 6 x 100 Hz controls from the recording. One character per six-bit value.\nconst notes="'+stream+'";\n',encoding='utf8')
print(ready.shape)
path=root.parent/'_temp/bloom2'
if path.exists():
    np.savez(path/'analysis.npz',hit=hit,raw=np.stack(data,1))

