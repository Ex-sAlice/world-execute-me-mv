/* The little scarlet point belongs to the listener. Follow one path across
   the stage, through the space above her hands, then out of the picture. */
function inHands(x,y,width,roll=0){
 const u=14*width/1536,v=-202*width/1536;
 return [x+u*cos(roll)-v*sin(roll),y+u*sin(roll)+v*cos(roll)]
}
function threadTail(z,p,length,hue,weight=2.4){
 const lo=max(0,p-length);
 if(p-lo<.0004)return;
 const pts=seq(46,t=>atC(z,t),lo,p);
 ribbon(pts,k=>weight*(.07+.94*k),hue);
 for(let j=1;j<9;j++){
   const q=p-.076*length*j;
   if(q<0)break;
   const b=atC(z,q);
   disc(...b,(10-j)*weight*.343,j%2?hue:white)
 }
}
function smallWorld(x,y,r,light=0){
 if(r<.5)return;
 glow(x,y,4*r,red,.29+.31*light);
 ring(x,y,r*(1.2+.49*light),alpha(flush,.73-.56*light),1.88);
 disc(x,y,r+2.3,stock);
 disc(x,y,r,flush);
 markStroke(x,y,r*.665,white,max(2,r*.087),{dot:.37});
 if(light>.005){
   const a=-.731-.3*light;
   spark(...polar(x,y,1.03*r,a),r*.67*light,lemon,.16,1.36);
   for(let j=0;j<9;j++){
      const phi=j*U/9+.086*T;
      line(...polar(x,y,r*(1.31+light*.33),phi),...polar(x,y,r*(1.31+light*(j%2?.85:1.14)),phi),flush,1.74)
   }
 }
}

