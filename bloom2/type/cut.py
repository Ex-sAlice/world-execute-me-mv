"""Typeset with outlines of five optical cuts, with only the characters used in this work.
All source notices are included in the program as well as the type/ folder. No installed fonts.
python bloom2/type/cut.py  (run fetch.py once if the font cache was cleared)
"""
from pathlib import Path
import re,math,json,sys
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
home=Path(__file__).resolve().parents[1]
base=home.parent/'_temp/bloom2/type'
files=[*sorted((home/'lib').glob('*.js')),home/'control.js']
text='\n'.join(f.read_text('utf8') for f in files if f.exists())
cn=sorted(set(re.findall('[一-鿿，。、？！　；：…「」《》—（）·×＋－∅∞→←]', text+'在场证明请在这里留下一笔轻点也可以重画保存为花听再来送给你触碰亲手写的只属于我们两个存在过松开重播全屏静音空格开始重听一朵花一首歌我有过的永远爱，。、？！「」六')))
latin=''.join(chr(i) for i in range(32,127))+'×÷±·…’‘”“—–°áéù'
class TypePath(BasePen):
    def __init__(self,gs,s):super().__init__(gs);self.d=[];self.s=s;self.bb=[9999,9999,-9999,-9999]
    def vec(self,p):
        x,y=round(p[0]*self.s),-round(p[1]*self.s)
        a,b,c,d=self.bb;self.bb=[min(a,x),min(b,y),max(c,x),max(d,y)]
        return str(x)+' '+str(y)
    def _moveTo(self,p): self.d.append('M'+self.vec(p))
    def _lineTo(self,p): self.d.append('L'+self.vec(p))
    def _curveToOne(self,a,b,c): self.d.append('C'+' '.join(map(self.vec,(a,b,c))))
    def _qCurveToOne(self,a,b): self.d.append('Q'+self.vec(a)+' '+self.vec(b))
    def _closePath(self):self.d.append('Z')
    def _endPath(self):pass
def pairs(f,chars,scale):
    result={}
    if 'GPOS' not in f:return result
    table=f['GPOS'].table
    if not table.LookupList:return result
    def dx(a):
        return (getattr(a.Value1,'XAdvance',0) or 0) if a else 0
    for lookup in table.LookupList.Lookup:
        if lookup.LookupType!=2:continue
        for sub in lookup.SubTable:
            names=sub.Coverage.glyphs
            for a,first in chars.items():
                if first not in names:continue
                if sub.Format==1:
                    records={t.SecondGlyph:dx(t) for t in sub.PairSet[names.index(first)].PairValueRecord}
                    for b,second in chars.items():
                        val=records.get(second,0)
                        if val:result[a+b]=round(val*scale)
                if sub.Format==2:
                    row=sub.Class1Record[sub.ClassDef1.classDefs.get(first,0)].Class2Record
                    for b,second in chars.items():
                        val=dx(row[sub.ClassDef2.classDefs.get(second,0)])
                        if val:result[a+b]=round(val*scale)
    return result
def cut(file,axes,letters=latin):
    font=TTFont(str(base/file),recalcTimestamp=False)
    sub=subset.Subsetter()
    sub.populate(text=''.join(letters))
    sub.subset(font)
    if axes:font=instantiateVariableFont(font,axes,inplace=True)
    glyphset=font.getGlyphSet()
    cmap=font.getBestCmap()
    chars={c:cmap[ord(c)] for c in letters if ord(c) in cmap}
    scale=1000/font['head'].unitsPerEm
    out={}
    for char,name in chars.items():
        g=glyphset[name];p=TypePath(glyphset,scale)
        g.draw(p)
        out[char]=[round(g.width*scale),re.sub(r' -','-',''.join(p.d)),p.bb if p.d else [0,0,0,0]]
    print(file,axes,len(out),'glyphs, missing',''.join(set(letters)-set(chars)))
    return {'g':out,'k':{} if letters==cn else pairs(font,chars,scale),'h': -out['H'][2][1] if 'H'in out else 880}
out=home/'glyphs.js'
result={}
if '--han' in sys.argv:result=json.loads(out.read_text('utf8').strip().split('const facebank=',1)[1].rstrip(';'))
else:
    result['B']=cut('Anton-Regular.ttf',{})
    result['S']=cut('SpaceGrotesk[wght].ttf',{'wght':640})
    result['I']=cut('BodoniModa-Italic[opsz,wght].ttf',{'opsz':44,'wght':510})
    result['R']=cut('BodoniModa[opsz,wght].ttf',{'opsz':54,'wght':520})
result['H']=cut('NotoSerifSC[wght].ttf',{'wght':660},cn)
out.write_text('// Unhinted outline data at 1000 units per em. Source names and notices appear in the document.\nconst facebank='+json.dumps(result,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf8')
print(out.stat().st_size,'bytes')

