"""Local release step. Only export files whose full render has passed verify.py."""
from pathlib import Path
import json, shutil, sys, hashlib, os
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
SYS=ROOT/'_temp'/'bloom2-film'
MASTER=SYS/'master'
OUT=ROOT/'delivery'
QA=HERE/'qa-local'  # Keep historical checks intact when reproducing this film.
NAMES={'uhd':OUT/'在场证明（第二版） - world.execute(me).mp4',
       'hd':OUT/'放映备份'/'在场证明（第二版） - 1080p60.mp4'}

def sha(p):
    with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()

def read(p):return json.loads(p.read_text(encoding='utf8'))

def safe_copy(source,dest,digest):
    assert source.is_file()
    assert dest.resolve().is_relative_to(ROOT.resolve())
    if dest.exists():
        if not dest.is_file() or sha(dest)!=digest:
            raise FileExistsError('Different file already at '+str(dest))
        return
    dest.parent.mkdir(exist_ok=True,parents=True)
    # Stage on the same volume. Hard links are not used, the output is independent.
    staging=SYS/('verified-'+digest+'-'+dest.suffix[1:]+'.tmp')
    if not staging.exists():
        with source.open('rb') as src,staging.open('xb') as f:
            shutil.copyfileobj(src,f,1024*1024*8)
            f.flush()
            os.fsync(f.fileno())
    assert sha(staging)==digest
    if dest.exists():raise FileExistsError(dest)
    staging.rename(dest)
    assert sha(dest)==digest
    print('OK',dest.name,dest.stat().st_size,digest,flush=True)

def main():
    checks={name:read(SYS/f'master-{name}-check.json') for name in NAMES}
    manifest=read(MASTER/'manifest.json')
    assert manifest['count']==12879 and manifest['meta']['tag']=='C97FA256'
    assert manifest['meta']['strokes']==266 and manifest['meta']['lobes']==7
    assert len(manifest['files'])==14
    assert manifest['source']==sha(OUT/'在场证明（第二版） - world.execute(me).html')
    assert sha(MASTER/'flower.svg')==sha(OUT/'在场证明（第二版） - C97FA256.svg')
    for key,dest in NAMES.items():
        src=MASTER/('master-'+key+'.mp4')
        r=checks[key]
        assert r['ok'] and r['video']['decoded']==12879 and r['audio']['max_lag_samples']<=1
        assert r['file']==dest.name and src.stat().st_size==r['bytes']
        assert sha(src)==r['sha256'] and sha(MASTER/'trajectory.json')==r['stroke_sha256']
        assert sha(MASTER/'flower.svg')==r['sources']['print']
        if dest.exists() and sha(dest)!=r['sha256']:raise FileExistsError(dest)
    QA.mkdir(exist_ok=True)
    for key,dest in NAMES.items():
        safe_copy(MASTER/('master-'+key+'.mp4'),dest,checks[key]['sha256'])
    for f in [MASTER/'manifest.json',MASTER/'trajectory.json',SYS/'master-uhd-check.json',SYS/'master-hd-check.json']:
        safe_copy(f,QA/f.name,sha(f))
    for mode in ['seek','continuous']:
        f=SYS/('master-play-'+mode+'.json')
        if f.exists():
            for trial in read(f):
                assert trial['filename'] in [v.name for v in NAMES.values()]
                assert trial['observations'][-1]['ended']
            safe_copy(f,QA/f.name,sha(f))
    print('Local checks complete.')
if __name__=='__main__':
    if not __debug__:raise RuntimeError('Checks require non-optimized Python')
    main()
