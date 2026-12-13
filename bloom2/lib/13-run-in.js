/* Prepare the paper and enamel before the audio clock starts. On a first
   run the graphics driver may compile a distinct path for each gradient,
   mask and ink blend. A tiny offscreen press proof covers those variants. */
function primePaper(){
 if(!glass||!loom)return;
 const old=C;
 const strip=surface(768,432);
 try{
    C=strip;
    C.lineJoin=C.lineCap='round';C.scale(.4,.4);
    ground(aoi,lapis);
    glow(982,534,1146,'#40309a',.82);
    glow(402,251,166,white,.19);
    glow(690,320,431,ink,.84);
    mistRing(969,510,320,1.35);
    // A clipped diagonal piece of type uses a different mask from upright lettering.
    push(976,478,-.056,1.1);C.transform(1,.02,.04,1,0,0);
    cry(128,0,{x:-44,y:-231,w:1752,h:432,bg:aoi,fg:stock,lead:lemon,style:1});
    pop();
    fit('R','w',610,395,476,407,ice,{stroke:night,w:9});
    const wax=linear(104,-123,502,468,midnight,'#333394',black,midnight,'#4d2591',night,black);
    disc(266,241,209,wax);
    ring(467,266,144,lemon,1.63,.71,4.66);
    disc(326,116,90,stock);
    let q=new Path2D();q.ellipse(459,415,201,144,.317,0,U);
    clip(q,()=>{
       ground(blue,deep);C.transform(1,.04,.023,1,0,0);
       bar(409,350,317,200,linear(409,360,712,422,ice,alpha(ink,0)));
       fit('I','w',491,384,162,128,white)
    });
    push(285,803,-.13,.92);
    const p=new Path2D();p.moveTo(-211,136);p.bezierCurveTo(-142,-223,219,-181,167,-126);p.lineTo(156,147);p.closePath();
    clip(p,()=>bar(-163,-202,342,388,linear(0,0,236,0,'#7985cb',alpha(ice,0))));
    pop();
    push(1127,245,.11);
    for(let d of [-1,1]){
      push(d*175,0,0,d,1);
      clip(p,()=>bar(-191,-188,431,459,linear(0,0,242,0,'#7985cb',alpha(ice,0))));
      pop()
    }
    pop();
    fade(.697,()=>pearlDrop(946,713,179,.27,0,1));
    pearlDrop(1436,511,103,0,0,1);
    push(1594,858,.07);
    C.transform(1,.02,.04,1,0,0);
    gate(-271,-90,542,181);disc(0,0,253,flush);
    ring(34,9,72,stock,6);fit('B','I',31,4,83,147,blue);pop();
    for(let r of [61,21,6,2,.51])glow(1693+r,773,max(2,r),red,.51);
    glow(1267,861,192,pink,.64);
    disc(1328,738,119,linear(0,43,0,997,red,'#ff715e',lemon));
    // The caustics use gradients inside an oval and a rectangular crop.
    // Draw them once on the offscreen strip while the plates decode.
    stillWater(725,756,1.12,.65)
 }finally{C=old}
 loom.start(px);
 loom.draw(globe3({bands:3,n:39,m:3,drift:0}),{type:strip.canvas,z:88});
 loom.draw(globe3({bands:3,n:39,m:3,drift:.174}),{type:inscription('WORLD.EXECUTE(ME);'),z:91});
 loom.g.flush()
}
