/* First contact. */
function coverInvite(x,y,k=1){
 push(x,y,0,k);
 ring(0,0,40.5,flush,2.8);
 ring(0,0,40.5+fract(T*.51)*23,alpha(flush,.53*(1-fract(T*.51))),1.96);
 nib(0,0,17.31,flush);
 han('画一笔，或轻点播放',74,0,32,midnight,63,'left');
 pop()
}
function opening(){
 const [u,v]=wander(14);
 const t=T*.67,m=sin(t),n=cos(.94*t),e=1+.017*m;
 const x=1556+u*.88,y=526+v*.91,r=495+6*sin(t*1.31);
 ground(stock);
 disc(x,y,r,aoi);
 ring(x,y,r+16,aoi,1.26);
 tickRing(x,y,r+26,360,alpha(aoi,.84),1.57,4,.062*T,1,6);
 satellites(x,y,r+47,92,aoi,1.17,-t*.12);
 const orbit=[x,y,803,298,-.604+.022*n];
 wire(...orbit,aoi,1.67);
 const lineT=2.245+.64*sin(.78*t);
 const rat=orbitPoint(...orbit,lineT);
 disc(...rat,7.7,aoi);ring(...rat,18,aoi,1.52);
 const z=1569*e,bx=994-u*.69+7*n,by=1094-5*m-v*.28;
 stamp(11,bx,by,z,{a:[0,1]});
 const [u1,v1]=[bx+.395*z,by-.421*z];
 spark(u1+16,v1+42,(10+6*sin(t*2.72)),aoi,.12,1.33);
 spark(u1-36,v1-23,(11+5*cos(t*4)),white,.31,1.38);
 spark(u1+8,v1-49,(29+13*sin(t*3.17)),white,.27,1.35);
 push(84,86);han('在场证明',0,0,39,midnight,318,'left');
 line(239,1,314,1,aoi,2.3);type('I','Mili',352,-1,45,aoi,{align:'left'});pop();
 fit('R','world',78,275,744,209,midnight,{align:'left',space:-42});
 fit('R','execute',76,470,890,207,midnight,{align:'left',space:-39});
 fit('I','(me);',331,720,522,188,aoi,{align:'left',space:-33});
 seal(179,720,56,midnight,stock,t*.24);
 radialText('S','A PROOF OF PRESENCE    /    A PROOF OF PRESENCE    /   ',179,720,90,15.76,midnight,-t*.25);
 coverInvite(124,956);
 wire(952,258,153,58,-.857+.06*sin(t),flush,1.93);
 disc(886,351,29+1.72*sin(t*4),flush);
 const shift=sin(t*1.18);
 papillon(982+26*shift+u,218-25*shift+v+12*sin(T*1.97),135,.61+.16*cos(t*1.83),flush,stock,.7);
 spark(854,213,18+5*sin(4*t),flush,.16,1.18);
 spark(836,192,6.12,flush,.16);spark(1071,164,11+7*n,flush,.16);
}
