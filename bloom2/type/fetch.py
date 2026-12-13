"""Optional build-time font sources. Verify each public blob and retain the OFL notices."""
from pathlib import Path
import hashlib, urllib.parse, urllib.request, concurrent.futures, time
project=Path(__file__).resolve().parents[2]
local=project/'_temp/bloom2/type'
local.mkdir(exist_ok=True,parents=True)
fonts=[["anton","Anton-Regular.ttf","4d65707db9d8663ccfa99cd28cd3a4e0025be178"],["anton","OFL.txt","93feddee37145696e123ea65a6772cab09663f9e"],["bodonimoda","BodoniModa-Italic[opsz,wght].ttf","174375b9265ac430071f6f1f20de8dbe088c61c1"],["bodonimoda","BodoniModa[opsz,wght].ttf","c5d582f8003ae692761dd8e9ce69de23cb9fea53"],["bodonimoda","OFL.txt","973cec73f0874f3b7821a44ff43e4a4c88e44844"],["notoserifsc","NotoSerifSC[wght].ttf","eab063faf229160a52d3760f5555150e4eb9e5bf"],["notoserifsc","OFL.txt","94d1bf7b52481343e2983fb7751e8b7abe1ea07b"],["spacegrotesk","SpaceGrotesk[wght].ttf","a1b2e6c26093066510a31147e7aec9abdc8d6c5e"],["spacegrotesk","OFL.txt","cb512b9af44ff61e75e1aad387b7424cdfab36a3"]]
def asset(row):
    family,file,expected=row
    url='https://raw.githubusercontent.com/google/fonts/main/ofl/'+family+'/'+urllib.parse.quote(file)
    target=local/file if file.endswith('ttf') else Path(__file__).with_name(family+'-OFL.txt')
    def ok(b):return hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==expected
    if target.exists() and ok(target.read_bytes()):return
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url,timeout=38) as response: b=response.read()
            assert ok(b),str(len(b))
            target.write_bytes(b)
            print(family,file,len(b),flush=True);return
        except Exception as exc:
            print(file,exc,flush=True)
    raise RuntimeError(file)
if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(5) as pool:list(pool.map(asset,fonts))
