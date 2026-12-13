/* A loom for paper, type and enamel. World y is down and z faces the audience.
   The grid is re-woven every frame from the current score. None of the surfaces is
   loaded geometry. Letter strips are composed in 2D and printed on the curved paper. */
const vec3={
 add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],
 sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
 unit:a=>{const z=1/(hypot(...a)||1);return a.map(k=>k*z)},
 times:(a,s)=>a.map(k=>k*s),
 along:(v,w,t)=>[v[0]+w[0]*t,v[1]+w[1]*t,v[2]+w[2]*t],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 blend:(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
};
const textil={
 pearl:['#06104d','#4163e2','#ccd5ff','#fffefe'],
 cyan:['#070f4c','#1030db','#47b7fe','#efffff'],
 blue:['#04062d','#0b20a9','#1547ff','#dadfff'],
 midnight:['#020317','#0a0a4c','#3447bd','#f6faff'],
 ink:['#03051f','#0f1034','#373966','#efecde'],
 red:['#280434','#a50035','#ff2335','#ffd3a7'],
 fire:['#370735','#c70b36','#ff5327','#ffe950'],
 plum:['#0c0640','#5d1dc2','#e866fa','#fffce5'],
 lemon:['#22134a','#e7781c','#fff752','#ffffde'],
 algae:['#08094b','#13559d','#3dffc3','#eeffea'],
 snow:['#17237e','#bfc4ff','#fcfbfc','#ffffff'],
 bone:['#170c32','#aba4b7','#f8f2df','#fffded'],
 petal:['#491152','#fc5790','#ffa5b1','#fff7ee'],
 pale:['#040737','#616bac','#c3d2ff','#ffffff']
};
function unrgb(a){let v=parseInt(a.slice(1,7),16);return [(v>>16)/255,(v>>8&255)/255,(v&255)/255]}
function turn3(x=0,y=0,z=0){
 const a=cos(x),b=sin(x),c=cos(y),d=sin(y),e=cos(z),f=sin(z);
 return [e*c,f*c,-d, e*d*b-f*a,f*d*b+e*a,c*b, e*d*a+f*b,f*d*a-e*b,c*a]
}
function spun3(m,x,y,z){
 return [m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z]
}
function projection(k={}){
 const {x=X,y=Y,z=500,rx=0,ry=0,rz=0,f=4.9}=k;
 const m=turn3(rx,ry,rz);
 return (u,v,w)=>{
    const [a,b,c]=spun3(m,u,v,w);
    const r=f/max(.21,f-c)*z;
    return [x+a*r,y+b*r,r/z,c]
 }
}
function loomEngine(){
 const cv=document.createElement('canvas');
 const g=cv.getContext('webgl2',{alpha:true,antialias:true,stencil:false,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 if(!g)return null;
 const vs=`#version 300 es
 precision highp float;
 layout(location=0) in vec3 pos;
 layout(location=1) in vec2 uv;
 layout(location=2) in vec3 norm;
 layout(location=3) in vec2 wear;
 uniform mat3 rotation;
 uniform vec4 camera;
 out vec2 st;
 out vec3 world;
 out vec3 normal;
 out vec2 ages;
 void main(){
    world=rotation*pos;
    normal=rotation*norm;
    st=uv;ages=wear;
    float focus=camera.w,dist=focus-world.z;
    vec2 scale=vec2(960.,-540.);
    vec2 offset=camera.xy-vec2(960.,540.);
    vec2 clip=(offset*dist+world.xy*camera.z*focus)/scale;
    gl_Position=vec4(clip,dist*1.01-0.201,dist);
 }`;
 const fs=`#version 300 es
 precision highp float;
 in vec2 st;
 in vec3 world;
 in vec3 normal;
 in vec2 ages;
 uniform vec3 ink[4];
 uniform vec3 overprint;
 uniform vec4 camera;
 uniform vec4 cut;
 uniform vec4 cloth;
 uniform vec4 letters;
 uniform vec4 light;
 uniform sampler2D typefilm;
 out vec4 frag;
 float sat(float t){return clamp(t,0.,1.);}
 float curve(float a){return a*a*(3.-2.*a);}
 vec3 grad(float u){
    vec3 b=mix(ink[0],ink[1],smoothstep(.0,.42,u));
    b=mix(b,ink[2],smoothstep(.25,.71,u));
    return mix(b,ink[3],smoothstep(.63,1.,u));
 }
 float stroke(float k,float width){
    float d=abs(fract(k+.5)-.5),a=max(fwidth(k),.0004);
    return (1.-smoothstep(max(0.,width-.62*a),width+.62*a,d))*(1.-smoothstep(.3,.83,a));
 }
 float thread(float k,float x){
    return (cos(k*6.2831853*x))*(1.-smoothstep(.2,.64,fwidth(k*x)));
 }
 void main(){
    vec3 eye=normalize(vec3(0.,0.,camera.w)-world);
    vec3 N=normalize(normal);
    bool back=dot(eye,N)<0.;
    N=back?-N:N;
    float t=light.x;
    vec3 sun=normalize(vec3(-.53+.42*sin(t),-.75+.24*cos(t),.58));
    float edge=1.-max(0.,dot(N,eye));
    vec3 R=reflect(-eye,N);
    float facing=dot(sun,N)*.5+.5;
    float u=st.x,v=st.y;
    float h=abs(v-.5)*2.;
    float a=cloth.z;
    float lineNumber=cloth.y;
    float metal=cloth.x;
    float freckle=stroke(u*93.+.3*sin(v*11.),.13)*stroke(v*14.,.24);
    float wax=0.;
    float cutEdge=min(v,1.-v);
    float rim=1.-smoothstep(0.,max(1.e-5,cloth.w)+fwidth(v),cutEdge);
    float rib=stroke(v*lineNumber,.114);
    float wave=thread(v,lineNumber);
    float lateral=thread(u,cut.x);
    float thick=dot(R,vec3(-.22,-.7,.56))+sin(3.1*R.x+1.4*R.y+3.*world.y+t)*.22;
    float panel1=pow(sat(.5+.5*sin(9.8*thick+.3)),2.);
    float panel2=pow(sat(.5+.5*sin(17.3*thick-.33)),12.);
    float flash=pow(sat(.5+.5*cos(7.4*R.y+2.*R.x+1.24*world.z)),9.)*smoothstep(.0,.74,R.x+.6);
    float shadow=ages.x+light.z*world.z;
    float satin= .12+.63*facing+.09*edge+.1*panel1+.08*flash;
    float foil= .09+.36*facing+.26*panel1+.25*panel2+.24*flash+.17*pow(edge,3.);
    float f=mix(satin,foil,metal)+shadow+light.y;
    f+=a*(wave*.044-rib*.179);
    f+=cut.y*lateral*.092;
    f-=.098*float(back)*light.w;
    f+=.03*h*h+ages.y;
    vec3 col=grad(f);
    col+=metal*.175*panel2+metal*.115*flash+pow(edge,6.)*vec3(.17,.18,.22);
    col+=.025*a*vec3(1.,0.,1.)*wave;
    col+=cut.w*max(0.,.32+panel1*.68)*(.5+.5*cos(vec3(0.,2.,4.)+thick*9.+world.x*6.1+t));
    float reverse=back&&letters.w>.5?-1.:1.;
    float moving=u*letters.x+letters.y;
    vec2 tex=vec2(moving,reverse>0.?v:1.-v);
    if(letters.w>1.5&&back)tex=vec2(-moving,v);
    float glyph=texture(typefilm,tex).a;
    if(letters.z>0.){
       col=mix(col,mix(overprint,overprint*.76+.24*col,.52),glyph*letters.z);
    }
    if(cut.z>0.){
       float quill=stroke(v*lineNumber,.5*(1.-cut.z));
       if(quill<.5&&rim<.1)discard;
    }
    float doubleLine=1.-smoothstep(.0012,.0012+fwidth(v),abs(cutEdge-.052));
    if(cloth.w>0.){
       col=mix(col,ink[0],.64*doubleLine);
       col=mix(col,ink[3],rim*.9);
       col=mix(col,ink[0],.88*(1.-smoothstep(.0,.0015+fwidth(v),cutEdge)));
    }
    frag=vec4(col,1.);
 }`;
 const prog=g.createProgram();
 for(const [type,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
    const sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);
    if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));
    g.attachShader(prog,sh);g.deleteShader(sh)
 }
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
 g.useProgram(prog);
 const loc=name=>g.getUniformLocation(prog,name);
 const m=['camera','rotation','ink[0]','overprint','cut','cloth','letters','light'].map(loc);
 const mesh=g.createBuffer(),order=g.createBuffer(),vao=g.createVertexArray();
 g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,mesh);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,order);
 let shift=0;
 for(const [j,size] of [3,2,3,2].entries()){
    g.vertexAttribPointer(j,size,g.FLOAT,false,40,shift);g.enableVertexAttribArray(j);shift+=size*4
 }
 g.enable(g.DEPTH_TEST);
 g.depthFunc(g.LESS);g.clearColor(0,0,0,0);
 const pigment=g.createTexture();g.bindTexture(g.TEXTURE_2D,pigment);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));
 const ext=g.getExtension('EXT_texture_filter_anisotropic');
 if(ext)g.texParameterf(g.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,min(4,g.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 let last=null;
 // A short ring of film textures holds the two alternating reels.
 // On the score they can interleave several times in one frame.
 const strips=new Map();
 function useStrip(type){
    if(!type||last===type)return;
    const found=strips.get(type);
    if(found){
       g.bindTexture(g.TEXTURE_2D,found);
       strips.delete(type);strips.set(type,found);
    }else{
       let slot;
       if(strips.size>=4){
          const old=strips.keys().next().value;
          slot=strips.get(old);strips.delete(old);g.bindTexture(g.TEXTURE_2D,slot)
       }else if(strips.size===0){slot=pigment;g.bindTexture(g.TEXTURE_2D,slot)}
       else{
          slot=g.createTexture();g.bindTexture(g.TEXTURE_2D,slot);
          g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
          g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
          g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
          g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);
          if(ext)g.texParameterf(g.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,min(4,g.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
       }
       g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,type);
       g.generateMipmap(g.TEXTURE_2D);strips.set(type,slot)
    }
    last=type
 }
 const start=(w=px)=>{
   if(cv.width!==w){cv.width=w;cv.height=w*9/16;g.viewport(0,0,cv.width,cv.height)}
   g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
 };
 const draw=(geom,k={})=>{
   const {x=X,y=Y,z=500,rx=0,ry=0,rz=0,f=4.9,pal='blue',metal=.49,threads=89,etch=.7,border=.012,die=0,
     cross=60,crossh=0,rainbow=.014,type=null,count=1,offset=0,coverage=1,back=2,ink=white,t=T*.43,whitepoint=0,depth=.09,duplex=1}=k;
   g.uniform4f(m[0],x,y,z,f);
   g.uniformMatrix3fv(m[1],false,turn3(rx,ry,rz));
   const palette=typeof pal==='string'?textil[pal]:pal;
   g.uniform3fv(m[2],palette.flatMap(unrgb));
   g.uniform3fv(m[3],unrgb(ink));
   g.uniform4f(m[4],cross,crossh,die,rainbow);
   g.uniform4f(m[5],metal,threads,etch,border);
   g.uniform4f(m[6],count,offset,type?coverage:0,back);
   g.uniform4f(m[7],t,whitepoint,depth,duplex);
   useStrip(type);
   g.bufferData(g.ARRAY_BUFFER,geom.a,g.STREAM_DRAW);
   g.bufferData(g.ELEMENT_ARRAY_BUFFER,geom.e,g.STREAM_DRAW);
   g.drawElements(g.TRIANGLES,geom.e.length,g.UNSIGNED_INT,0)
 };
 return {cv,g,start,draw}
}
let loom=null;
function startLoom(){
 if(!glass)return;
 try{loom=loomEngine()}catch(e){loom=null}
}

const typebox=new Map();
function inscription(name,face='S',o={}){
 const {space=22,style=1,trim=0,w=2048,h=256}=o;
 const key=name+'|'+face+'|'+space+'|'+style+'|'+trim+'|'+w+'|'+h;
 if(typebox.has(key))return typebox.get(key);
 const save=C;
 C=surface(w,h);
 const ht=h*(style===2?.57:style===1?.59:.74);
 fit(face,name,w*.5,h*.5,w-2*(trim||.024*w),ht,white,{space});
 if(style===1){
    bar(0,h*.099,w,h*.0097,white);bar(0,h*.893,w,h*.0097,white);
    spark(0,h*.5,28,white);spark(w,h*.5,28,white)
 }
 if(style===2)for(let j=0;j<63;j++){
    const k=j/63,x=k*w;
    bar(x,13,3,j%7===0?21:8,white);bar(x,h-19,3,j%7===0?-13:4,white)
 }
 const strip=C.canvas;C=save;
 if(typebox.size>17)typebox.delete(typebox.keys().next().value);
 typebox.set(key,strip);
 return strip
}
// Regular meshes have shared index buffers and a small pool of vertex buffers.
// A surface is consumed inside the same draw call, never cached as a movie frame.
const brocades=new Map();
function fabric(n,m,p,flags={}){
 const {wrapU=false,wrapV=false,reps=1}=flags;
 const key=n+'/'+m+'/'+reps;
 let g=brocades.get(key);
 const row=(m+1)*10,N=row*(n+1);
 if(!g){
   const a=new Float32Array(N*reps),e=new Uint32Array(n*m*6*reps);
   let j=0;
   for(let k=0;k<reps;k++)for(let u=0;u<n;u++)for(let v=0;v<m;v++){
      const first=(k*(n+1)+u)*(m+1)+v,second=first+m+1;
      e[j++]=first;e[j++]=second;e[j++]=first+1;e[j++]=second;e[j++]=second+1;e[j++]=first+1
   }
   g={a,e,n,m,reps};
   if(brocades.size>30)brocades.delete(brocades.keys().next().value);
   brocades.set(key,g)
 }
 const a=g.a;
 for(let k=0;k<reps;k++){
    for(let i=0;i<=n;i++){
       const t=i/n;
       const j0=k*N+i*row;
       for(let j=0;j<=m;j++){
           const r=j/m;
           const q=p(t,r,k,i,j);
           const idx=j0+j*10;
           a[idx]=q[0];a[idx+1]=q[1];a[idx+2]=q[2];a[idx+3]=q[5]??t;a[idx+4]=q[6]??r;
           a[idx+8]=q[3]||0;a[idx+9]=q[4]||0
       }
    }
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
       const idx=k*N+i*row+j*10;
       const left=i===0?idx+(wrapU?row*(n-1):0):idx-row,right=i===n?idx-(wrapU?row*(n-1):0):idx+row;
       const top=j===0?idx+(wrapV?(m-1)*10:0):idx-10,bottom=j===m?idx-(wrapV?(m-1)*10:0):idx+10;
       const x=a[right]-a[left],y=a[right+1]-a[left+1],z=a[right+2]-a[left+2];
       const u=a[bottom]-a[top],v=a[bottom+1]-a[top+1],w=a[bottom+2]-a[top+2];
       const A=y*w-z*v,B=z*u-x*w,D=x*v-y*u,d=1/(sqrt(A*A+B*B+D*D)||1);
       a[idx+5]=A*d;a[idx+6]=B*d;a[idx+7]=D*d
    }
 }
 return g
}
function wireModel(g,opt){
 const {n,m,a,reps}=g;
 const {pal='blue',etch=.5}=opt;
 const [shade,low,mid,glint]=typeof pal==='string'?textil[pal]:pal;
 const view=projection(opt);
 const fn=(i,j,k)=>{
   const l=((k*(n+1)+min(n,i))*(m+1)+min(j,m))*10;
   return view(a[l],a[l+1],a[l+2])
 };
 const step=max(1,floor(n/(reps>4?16:147))),rr=max(1,floor(m/(reps>4?5:8)));
 let faces=[];
 for(let k=0;k<reps;k++)for(let i=0;i<n;i+=step)for(let j=0;j<m;j+=rr){
    const p=fn(i,j,k),q=fn(i+step,j,k),r=fn(i+step,j+rr,k),v=fn(i,j+rr,k);
    const light=.5+.42*sin(.12*i+.18*j+T+v[3]+k);
    const z=.25*(p[3]+q[3]+r[3]+v[3]);
    faces.push({i,j,k,p,q,r,v,z,light:cap(.91*light+.37*z)})
 }
 faces.sort((a,b)=>a.z-b.z);
 for(const {p,q,r,v,light:l,j} of faces){
    const col=l<.5?tone(shade,mid,l*2):tone(mid,glint,l*2-1);
    if(!opt.die)poly([p,q,r,v],col,col,.74);
    line(p[0],p[1],q[0],q[1],alpha(j?shade:glint,.43+.46*etch),1.48)
 }
}
function volume(draw){
 if(!loom||loom.g.isContextLost()){draw(wireModel);return}
 loom.start(px);
 draw(loom.draw);
 C.drawImage(loom.cv,0,0,W,H)
}
function render3d(geom,o={}){
 if(o.z!=null&&o.z<=.001)return;
 volume(d=>d(geom,o))
}
function knot3(o={}){
 const {path:f=null,p=3,q=4,orbit=.688,tube=.288,lift=.45,twist=3,phase=0,height=.255,
  rumple=.018,swell=.17,flared=0,wave=.021,spokes=13,n=384,m=10,part=1}=o;
 const point=f||(t=>{
   const a=t*U,b=a*q+phase,u=a*p+(o.roll||0);
   const radius=orbit+tube*cos(b);
   return [radius*cos(u),radius*sin(u),lift*sin(b)]
 });
 const {sub,cross,unit,along,add,times}=vec3;
 let base,side,up,k,radius,straight,fall;
 return fabric(n,m,(t,v,_,i,j)=>{
    const u=t*part,e=U*u;
    if(j===0){
       base=point(u);
       const tangent=unit(sub(point(u+.00009),point(u-.00009)));
       const lateral=unit(cross(tangent,o.pole||[0,0,1]));
       const normal=cross(lateral,tangent);
       k=e*twist+sin(e*q+phase)*swell+(o.torsion||0);
       side=add(times(lateral,cos(k)),times(normal,sin(k)));
       up=add(times(normal,cos(k)),times(lateral,-sin(k)));
       radius=height*(1+flared*cos(e*q+phase))*((o.taper?max(.01,sin(PI*t))**o.taper:1));
       straight=sin(2*e+phase);
       fall=cos(e*spokes-2*phase)
    }
    const x=(2*v-1);
    const a=radius*x,b=rumple*(x*x-.6)*straight+wave*fall*x**3;
    const d=along(along(base,side,a),up,b);
    return [d[0],d[1],d[2],.092*abs(x)-.056]
 },{wrapU:part===1&&!f&&twist%1===0})
}
function globe3(o={}){
 const {bands=9,n=152,m=4,drift=T*.29,rise=0,gap=.2,length=PI,phase=0,twist=0,swirl=0}=o;
 return fabric(n,m,(t,v,l)=>{
   const a=U*t+drift*(l%2?1:-1)+phase+swirl*sin(1.4*l)+twist*v;
   const b=length*((l+.5+(v-.5)*(1-gap))/bands-.5);
   const r=cos(b);
   return [r*cos(a),sin(b),r*sin(a)+rise,0,.017*sin(l),t,v]
 },{wrapU:true,reps:bands})
}

