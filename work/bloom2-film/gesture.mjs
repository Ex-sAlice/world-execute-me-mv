// A single drawn gesture. Time is in seconds in the opening shot, pressure
// is a fraction of one. A pause at the lower turn gives the nib its weight.
export const fps=60,preFrames=138,startFrame=28,releaseFrame=119;
export function handwriting(){
  const [cx,cy,r]=[930,317,94];
  const curves=[
   [0,     -.068,-.349],
   [.202,  -.198,-.822, -.783,-.863, -.931,-.446],
   [.424, -1.081,-.027, -.512, .425,  .017, .878],
   [.477,   .084, .938,  .091, .946,  .123, .885],
   [.784,   .336, .547, 1.122,-.059,  .852,-.616],
   [.986,   .643,-1.04,  .129,-.933, -.045,-.378],
   [1,     -.047,-.366, -.052,-.349, -.064,-.318]
  ];
  const count=Math.round((releaseFrame-startFrame)*3);
  const seconds=(releaseFrame-startFrame)/fps;
  const cubic=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3;
  const {sin,cos}=Math;
  const arr=[];
  for(let i=0;i<=count;i++){
     const u=i/count;
     // Start and lift gently. Hand speed varies through the turns.
     let f=u-.028*sin(2*Math.PI*u)-.008*sin(4*Math.PI*u)+.0026*sin(10*Math.PI*u);
     f=Math.min(1,Math.max(0,f));
     const j=Math.max(1,curves.findIndex(p=>p[0]>=f));
     const [end,a,b,c,d,e,g]=curves[j],last=curves[j-1];
     const t=(f-last[0])/(end-last[0]);
     const x=cubic(last.at(-2),a,c,e,t),y=cubic(last.at(-1),b,d,g,t);
     let drift=Math.sin(Math.PI*Math.pow(u,.8));
     const x0=cx+x*r+drift*(.74*sin(34*u+.1)+.42*sin(83*u)+.12*cos(175*u));
     const y0=cy+y*r+drift*(.53*sin(43*u-.71)+.27*cos(121*u)+.16*sin(188*u));
     const force=.23+.395*Math.sin(Math.PI*u)**.6+.125*Math.sin(4*Math.PI*u+.1)+.06*cos(10*Math.PI*u);
     arr.push([+x0.toFixed(3),+y0.toFixed(3),+((startFrame/fps+u*seconds)*1000).toFixed(4),+force.toFixed(4)])
  }
  return arr
}
