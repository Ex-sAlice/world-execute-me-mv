/* The dot between "world" and "execute" becomes the listener's drawing.
   The window and controls are never photographed. Only the paper is inked. */
let movie;
function movieDot(u,v,n){
 const {settings:cfg,live}=movie;
 const down=T*cfg.fps-cfg.startFrame,lift=T*cfg.fps-cfg.releaseFrame;
 const warm=1-s(-13,4,down),liftQ=s(0,12,lift);
 const A=cfg.marks[0];
 const [hx,hy,r]=visitor.signed;
 const z=T*.81,leave=s(-4,43,down);
 wire(952+26*leave,196-45*leave,149-29*leave,57-9*leave,-.776+.062*sin(z),alpha(flush,.79-.28*leave),1.93);
 const [dx,dy]=[972+43*sin(z+.36)+u,145-27*sin(z)+v+13*sin(1.67*T)];
 papillon(dx,dy,126,.63+.178*cos(1.84*T),flush,stock,.72);
 spark(855,141,14+6*sin(4*T),flush,.14,1.17);
 spark(826,119,5.71,flush,.16);spark(1071,106,13+6*n,flush,.16);
 if(warm>.01){
    const go=s(-19,1,down);
    const [ax,ay]=atC([886,351,928,359,A[0]-19,A[1]-14,A[0],A[1]],go);
    disc(ax,ay,(29+1.69*sin(T*4))*(.43+.57*warm),flush);
    ring(ax,ay,(30+6*go),alpha(flush,go*.96),2.21)
 }
 if(live?.length){
    fade(1-liftQ,()=>movie.traceFoil());
    // Register the lifted pen with the first frame of switchOn().
    const match=s(5,cfg.preFrames-cfg.releaseFrame,lift);
    const k=1-.065*match;
    const x=X+(hx-X)*k,y=Y+(hy-Y)*k,rr=r*k*(1+.12*match);
    if(liftQ>0)fade(liftQ,()=>{
       markStroke(x,y,rr,white,18*(1-match));
       markStroke(x,y,rr,flush,mix(13.5,12*.935,match))
    });
    const g=gauss(lift-7,4.36);
    if(g>.003){
       const pos=visitor.move(.794);
       spark(x+rr*pos[0],y+rr*pos[1],39*g,midnight,.17,1.26);
       spark(x+rr*pos[0],y+rr*pos[1],29*g,white,.17,1.27)
    }
 }
}
