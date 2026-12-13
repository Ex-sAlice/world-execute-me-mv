/* Thin-film finish. The only sampler is the drawing just made by the pen.
   The relief follows the local ink edges, not a pre-existing noise or displacement map. */
function lightbox(surface){
 const gl=surface.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function attach(type,src){
   const sh=gl.createShader(type);
   gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 attach(gl.VERTEX_SHADER,`#version 300 es
 out vec2 v;
 void main(){
    v=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
    gl_Position=vec4(2.*v-1.,0.,1.);
 }`);
 attach(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 v;
 uniform sampler2D image;
 uniform vec2 size;
 uniform float t;
 uniform vec4 material, optical, tint, light, tide;
 out vec4 result;
 float n(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
 }
 vec3 ink(vec2 p){return texture(image,p).rgb;}
 // A plane below the pair. Solve in world space with an inverse perspective
 // projection; the red seal displaces the water on two successive notes.
 float crest(float r,float time){
    float a=r-time*317.;
    return 1.31*cos(.053*a)*exp(-.000058*a*a)*smoothstep(-.05,.12,time);
 }
 vec3 pool(vec3 enamel,vec2 p){
    float h=tide.y-p.y, z=394./(394.+h);
    vec2 at=vec2(p.x-tide.x,3.73*h)*z;
    float r=max(1.,length(at)), u=tide.z;
    vec2 arm=at/r;
    float ripples=crest(r,u-.86)+crest(r,u-2.74);
    float phase=.044*r-3.*u;
    float a=sin(at.y*.176+at.x*.037+3.8*u+sin(phase)*.8);
    float b=sin(at.y*.34-at.x*.022-2.3*u+1.5*a);
    float c=cos(at.y*.082+at.x*.032+2.3*u+1.4*b);
    float swell=.42*sin(phase)+ripples;
    vec2 slope=arm*swell+vec2(.17*a+.081*b+.13*c,.47*a+.27*b+.58*c);
    vec2 reflectAt=vec2(p.x,tide.y+h);
    reflectAt+=slope*vec2(7.,24.)*smoothstep(0.,65.,h)*(.59+.004*h);
    reflectAt.y=max(tide.y+1.,reflectAt.y);
    vec3 reflected=ink(reflectAt/vec2(1920.,1080.));
    float glow=exp(-abs(at.x)*.015);
    float fresnel=(.73*z*z+.031)*(1.-.63*smoothstep(910.,1510.,p.x));
    float stripe=pow(max(0.,.5+.5*b),14.);
    float ray=pow(clamp(slope.y*.59+.14,0.,1.),6.)*(1.2-z*.5);
    vec3 glint=vec3(.28,.53,1.)*ray*(.35+.63*abs(ripples))+
          vec3(.95,.075,.156)*glow*(.29+.52*stripe+.34*ray)*tide.w;
    return enamel + reflected*fresnel*vec3(.89,.97,1.)+glint;
 }
 void main(){
    vec2 q=v, px=1./size, p=v*vec2(1920.,1080.), d=v-.5;
    float edge=dot(d,d);
    q+=d*(edge-.246)*.197*optical.x;
    float seed=floor(t*25.);
    float sheet=n(vec2(floor(p.y/23.),seed));
    float melt=optical.z;
    q.x+=melt*.006*(sin(p.y*.034+t*7.)+.5*cos(p.x*.017-t*5.+p.y*.034));
    q.y+=melt*.003*cos(p.x*.025+sheet*.05-t*4.5);
    float cut=step(.796,sheet)*optical.y;
    q.x+=.096*cut*(sheet-.89)*9.+.001*optical.y*sin(p.y*4.+t*62.);
    vec2 split=vec2(.000385,.00018)*optical.w+optical.y*(vec2(.0022,0.)+d*.0031);
    vec3 base=ink(q);
    base.r=mix(base.r,ink(q+split).r,.64);
    base.b=mix(base.b,ink(q-split).b,.74);
    if(tide.y>0. && p.y<tide.y)base=pool(base,p);
    float value=dot(base,vec3(.242,.66,.098));
    vec2 relief=vec2(1.,-1.3)*px;
    float emboss=dot(ink(q+relief)-ink(q-relief),vec3(.248,.62,.132));
    float ridge=sin((p.y*.63+p.x*.43)+2.*sin(p.x*.013+sin(t*.4)+p.y*.021));
    float toner=step(.64,ridge)*(.6+.4*sin(p.x*.7-p.y*.27));
    float weight=1.-abs(value*2.-1.);
    vec3 c=base;
    c+=vec3(.056,.079,.099)*toner*material.z*(.06+weight);
    c+=material.w*.109*emboss;
    float stain=n(floor(p*1.45))-.5;
    float rough=n(gl_FragCoord.xy)-.5;
    float scroll=n(floor(p*1.115)+seed*11.7)-.5;
    c+=material.x*(.46*stain+.43*rough+.32*scroll)*(.77+.43*weight);
    c+=.12*light.z*pow(max(.0,cos(p.x*.0056+p.y*.0067+t*1.83)),5.)*vec3(.24,.79,.98)*(1.-value);
    vec3 b=vec3(0.);
    for(int i=0;i<9;i++){
       float f=float(i),a=f*2.39996;
       vec2 offset=(1.6+2.7*f)*vec2(cos(a),sin(a))/vec2(1920.,1080.);
       b+=max(vec3(0.),ink(q+offset)-.58);
    }
    c+=material.y*b*(1.-c*.74)*.111111;
    c*=1.-.64*light.y*edge*edge;
    c=mix(c,vec3(.037,.044,.14)+value*vec3(.98,.94,.86),light.w);
    c=mix(c,tint.rgb,tint.a);
    c=mix(c,vec3(1.),light.x);
    result=vec4(c,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const u=['size','t','material','optical','tint','light','tide'].map(n=>gl.getUniformLocation(program,n));
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const p of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);
 for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 let w=0;
 return function(){
   if(w!==px){
     w=px;
     const h=w*9/16;
     gl.viewport(0,0,w,h);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.uniform2f(u[0],w,h)
   }
   const f=FX,k=parseInt(f.tint.slice(1),16);
   gl.uniform1f(u[1],T);
   gl.uniform4f(u[2],f.grain,f.glow,f.etch,f.relief);
   gl.uniform4f(u[3],f.glass,f.crack,f.melt,f.split);
   gl.uniform4f(u[4],(k>>16)/255,(k>>8&255)/255,(k&255)/255,cap(f.dye));
   gl.uniform4f(u[5],cap(f.light),f.vignette,f.film,cap(f.old));
   if(f.tide)gl.uniform4fv(u[6],f.tide);else gl.uniform4f(u[6],0,0,0,0);
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,plate);
   gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
function openPress(){
 canvas=document.getElementById('painting');
 try{glass=lightbox(canvas)}catch(e){glass=null}
 if(glass){
   plate=document.createElement('canvas');
   canvas.addEventListener('webglcontextlost',event=>{
     event.preventDefault();
     plate.id=canvas.id;canvas.replaceWith(plate);canvas=plate;
     glass=null;
     if(typeof insist==='function')insist()
   },{once:true})
 }else{
   const next=canvas.cloneNode(false);
   canvas.replaceWith(next);canvas=plate=next
 }
 C=plate.getContext('2d',{alpha:false,desynchronized:false});
 resizePress(1920)
}
function resizePress(w){
 px=round(w/16)*16;scale=px/W;
 for(let e of new Set([canvas,plate]))if(e.width!==px){e.width=px;e.height=px*9/16}
}
function frame(t,mode=0){
 T=t;B=beatAt(t);
 A=mode===0||typeof mode==='function'?soundAt(max(0,t)):{low:.35,bass:.34,voice:.28,high:.24,side:.13,attack:.05,beat:.1,accent:.05,force:.3};
 FX={grain:.057,glow:.092,etch:.39,relief:.54,glass:0,crack:0,melt:0,split:.43,tint:night,dye:0,light:0,vignette:.18,film:0,old:0};
 C.save();
 C.setTransform(scale,0,0,scale,0,0);C.lineJoin='round';C.lineCap='round';C.globalAlpha=1;
 ground(pearl);
 if(mode===0)perform();else if(mode===1)opening();else if(mode===2)afterword();else mode();
 if(!glass){
    if(FX.dye>0)ground(alpha(FX.tint,FX.dye));
    if(FX.light>0)ground(alpha(white,FX.light))
 }
 C.restore();
 if(glass)glass()
}
