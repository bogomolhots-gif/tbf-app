import{GLAZES as e,studioMark as t}from"./hub-BN4IosGz.js";import{bowlMesh as n,cameraFrame as r}from"./bowlMesh-BOIJoy3q.js";var i=Math.PI*2;function a(e){let t=[],n=[],r=e.well+.15,a=e.chimney?e.chimney-1:0,o=813039,s=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function c(e,n,r,i,a,o,s){let c=Math.hypot(i,a,o);t.push(e,n,r,i/c,a/c,o/c,s)}for(let e=0;e<=15;e++){let t=a+(r-a)*e/15;for(let r=0;r<88;r++){let a=i*r/88,o=e*88+r,l=e*88+(r+1)%88,u=-4.1+(e&&e<15?s():0);c(t*Math.sin(a),u,t*Math.cos(a),s()-.5,1,s()-.5,7),e!==15&&(t&&n.push(o,l,o+88),n.push(o+88,l,l+88))}}let l=Math.round((r**2-a**2)*.22);for(let e=0;e<l;e++){let e=s()*i,o=Math.sqrt(a**2+(r**2-a**2)*s()),l=Math.min(a?o-a:r,r-o),u=Math.min(2.4+s()*5.4,l*.95);if(u<.6)continue;let d=Math.min(u*.47,.66+s()*1.48),f=o*Math.sin(e),p=o*Math.cos(e),m=-3.2+s()*2.2,h=8+s()*.44,g=s()*i,_=Math.cos(g),v=Math.sin(g),y=(s()-.5)*d,b=t.length/7;for(let e of[-1,0,1]){let t=e?u*.77:u;for(let n of[-1,1]){let r=e?e*d:y;c(f+_*t*n-v*r,m+(e?-.56:.48)+s()*.56,p+v*t*n+_*r,-e*v,1,e*_,h)}}for(let e of[b,b+2])n.push(e,e+2,e+1,e+1,e+2,e+3)}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function o({slices:e,view:t,mode:n}){let r=document.createElement(`canvas`);r.width=r.height=384;let i=r.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Bowl surface unavailable`);let a=[`#f00`,`#0f0`,`#00f`];if(i.fillStyle=a[n===`layers`?e.length-1:0],i.fillRect(0,0,r.width,r.height),n!==`layers`){let n=r.width/2,o=n/t.r;i.setTransform(o,0,0,o/t.tilt,n,n-t.cy*o/t.tilt),i.lineWidth=.4;for(let[t,n]of e.entries()){if(t===0)continue;let e=new Path2D(n.d);i.fillStyle=i.strokeStyle=a[t],i.fill(e),i.stroke(e)}}return r}var s=`
attribute vec3 aPoint;
attribute vec3 aNormal;
attribute float aSurface;
uniform vec2 uSize;
uniform vec4 uTurn;
uniform float uMiddle;
varying vec3 point, normal;
varying float surface;
vec3 camera(vec3 p) {
  vec2 xz=mat2(uTurn.x,-uTurn.y,uTurn.y,uTurn.x)*p.xz;
  vec2 yz=mat2(uTurn.z,uTurn.w,-uTurn.w,uTurn.z)*vec2(p.y,xz.y);
  return vec3(xz.x,yz);
}
void main() {
  vec3 size=uSize.xyx;
  point=aPoint;
  normal=camera(aNormal/size);
  surface=aSurface;
  vec3 pos=camera(aPoint*size);
  gl_Position=vec4(pos.x/103.,(pos.y-uMiddle)/103.,-pos.z/256.,1.);
}`,c=`
precision highp float;
varying vec3 point, normal;
varying float surface;
uniform vec3 uLight, uMain, uDeep, uClay;
uniform vec4 uModel;
uniform vec3 uFinish;
uniform sampler2D uMap;
uniform vec4 uDose, uMark;
uniform vec4 uTurn;
float hash(vec2 p) {
  vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), t=fract(p);
  t=t*t*(3.-2.*t);
  return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),t.x),t.y);
}
float soft(float x,float width) { return exp(-x*x/(width*width)); }
// Texture coordinates live on the pot, not the camera. The front window
// shows the layers, bottom first; the open surface shows the last layer.
vec3 ingredient(vec3 weights, vec2 st, vec3 N, float height, float curl) {
  weights/=max(dot(weights,vec3(1.)),.001);
  vec3 tone=weights.r*vec3(.75,.91,.32)+weights.g*vec3(.69,.53,.98)+weights.b*vec3(1.,.44,.27);
  float grain=noise(st*.79);
  float vein=noise(st*vec2(.34,1.55));
  float shine=max(0.,dot(N,normalize(vec3(-.32,.68,.69))));
  float gleam=soft(1.-shine,.06)*smoothstep(.41,.83,grain);
  vec3 shaded=tone*(.25+.23*grain+.19*vein+.41*shine+.19*height+curl);
  shaded+=vec3(.97,.92,.79)*(.25*gleam+.12*smoothstep(.72,.89,vein));
  if(uDose.w>0.) {
    float selected=uDose.w<1.5 ? weights.r : uDose.w<2.5 ? weights.g : weights.b;
    shaded*=.24+.84*selected;
  }
  return shaded;
}
void main() {
  vec3 N=normalize(normal);
  float h=-point.y, r=length(point.xz);
  float type=floor(surface+.5);
  if(type>=7.) {
    vec3 shares=texture2D(uMap,.5+point.xz/(2.*(uModel.y-1.))).rgb;
    float paper=type==8. ? (surface-8.)-.1 : -.28;
    vec3 result=ingredient(shares,point.xz,N,(4.-h)/4.,paper);
    result*=1.-.56*smoothstep(uModel.y-7.,uModel.y,r);
    if(uModel.z==0.||uModel.z==1.) result*=.58+.42*smoothstep(14.,21.,r);
    gl_FragColor=vec4(result,1.);
    return;
  }
  float a=atan(point.x,point.z+.00001);
  float seed=uModel.w;
  vec2 uv=vec2(53.*a+seed,h);
  float rough=noise(uv*1.52);
  float trail=noise(uv*vec2(.21,.035));
  float wave=noise(uv*vec2(.06,.038));
  float dip=uFinish.x+sin(5.*a+seed)*4.5+sin(2.*a)*4.+trail*9.;
  bool inside=type==3.;
  bool chimney=type==5.;
  bool brass=type==6.;
  float coat=(inside||chimney)?1.:1.-smoothstep(dip-1.,dip+.25,h);
  float coating=uFinish.y*coat;
  float grain=rough-.5;
  float rings=sin(h*2.85+.22*sin(a*3.));
  vec3 stone=uClay*(.98+grain*.25+rings*.036);
  float value=.26+.30*wave+.33*trail+.12*grain+.11*cos(3.*a+seed);
  value+=.13*soft(h-4.,3.)-.15*smoothstep(18.,54.,h);
  vec3 slip=mix(mix(uDeep,uMain,smoothstep(.15,.64,value)),uLight,smoothstep(.61,1.,value)*.8);
  slip*=1.-.19*soft(h-dip+1.25,1.3);
  vec3 color=mix(stone,slip,coating);
  float shine=mix(.055,uFinish.z,coat);
  // A narrow slip line, and grooves on the turned foot.
  float inlay=soft(h-uModel.x*.88,.87);
  color=mix(color,mix(uMain,uLight,.24),.56*inlay);
  if (brass) { color=vec3(.94,.63,.24); shine=.85; }
  vec3 key=normalize(vec3(-.67,.8,.54));
  float diffuse=.57+.55*max(0.,dot(N,key));
  float rim=pow(1.-clamp(N.z,0.,1.),3.);
  vec3 refl=reflect(vec3(0,0,-1),N);
  float strip=soft(refl.x+.85,.15)*soft(refl.y-.22,.68)
    +.92*soft(refl.x-.78,.055)*soft(refl.y,.8);
  float dome=soft(refl.y-.8,.17)*soft(refl.x+.38,.58);
  float flecks=smoothstep(.78,.94,rough)*.3;
  float gloss=(.59*strip+.85*dome+flecks*.67+.22*rim)*shine;
  vec3 rgb=color*diffuse+vec3(.86,.95,1.)*gloss;
  rgb+=vec3(.26,.65,.76)*(.29*rim+.095*max(0.,N.x));
  rgb+=vec3(.7,.44,.28)*.24*soft(N.x-.65,.24);
  if (inside) rgb*=.99-.55*smoothstep(3.,39.,h);
  if (type==4.) rgb*=.055;
  float bore=99.;
  if (inside && abs(uModel.z)>1.) {
    float stepA=6.2831853/abs(uModel.z);
    float d=a-stepA*floor(a/stepA+.5);
    bore=length(vec2(r*sin(d),r*cos(d)-uModel.y*.37));
    if (uModel.z>0.) bore=min(bore,r);
  }
  if (chimney && uModel.z==1.) bore=length(vec2((h-2.)*1.48,sin(a*3.)*10.));
  rgb*=.052+.948*smoothstep(3.9,5.9,bore);
  // The same four inlaid strokes seen in the recipe. A cylindrical
  // projection keeps them attached to the foot as it turns.
  float mh=h-uModel.x+23.;
  if(uMark.x>0. && abs(a)<.39 && mh>-14. && mh<4.) {
    float x=30.*a;
    float line=soft(mh-1.3+.012*x*x,.85)*(1.-smoothstep(9.,10.4,abs(x)));
    vec4 dx=vec4(x)+vec4(6.,2.,-2.,-6.)+vec4(mh+2.)/uMark;
    vec4 strokes=exp(-dx*dx*1.35)*(1.-smoothstep(vec4(.1),vec4(1.),abs(mh+2.+uMark*.5)-uMark*.5));
    float gold=clamp(line+dot(strokes,vec4(1.)),0.,1.);
    rgb=mix(rgb,vec3(1.,.79,.49)*diffuse, gold*.91);
  }
  if(uDose.x>0. && h>=3. && h<=uDose.x && r>uModel.y*.6 && !inside) {
    // Reveal the proportions through the front, retaining a ceramic rim
    // and both edges of the wall even while the vessel rotates.
    float front=dot(point.xz,vec2(-uTurn.y,uTurn.x))/r;
    float window=smoothstep(.39,.46,front)*smoothstep(3.,4.7,h)*(1.-smoothstep(uDose.x-1.5,uDose.x,h));
    float f=clamp((uDose.x-h)/(uDose.x-3.),0.,1.);
    vec3 shares=f<uDose.y ? vec3(1.,0.,0.) : f<uDose.z ? vec3(0.,1.,0.) : vec3(0.,0.,1.);
    float line=min(abs(f-uDose.y),abs(f-uDose.z))*(uDose.x-3.);
    float mottling=noise(uv*vec2(.19,.29))-.5;
    vec3 cut=ingredient(shares,uv,N,.38,.06+.52*mottling);
    cut*=.59+.41*smoothstep(.36,.79,front);
    cut=mix(cut,vec3(.18,.09,.07),.84*(1.-smoothstep(.08,.75,line)));
    cut+=vec3(.92,.9,.77)*.28*soft(line-.86,.32);
    rgb=mix(rgb,cut,window*.97);
  }
  gl_FragColor=vec4(rgb,1.);
}`,l={clay:[10442296,39,.87,.43],red:[10569260,26,.76,.35],white:[13808791,46,.78,.43],porcelain:[13878710,74,.94,.94],glazed:[8536617,62,1,.95],stone:[6574678,34,.86,.56],glass:[4218464,170,.92,1.18],silicone:[3419704,170,.89,.14],dark:[3483434,29,.72,.4]},u=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function d({shape:e,model:t},n){return e===`vortex`?1:n.chimney?0:t===`japona-hookah-chasha`?4:e===`turkish`?6:e===`egyptian`?4:e===`killer`?-5:5}function f(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function p(i){let p=i.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!p)return null;let m=p.createProgram(),h=p.createBuffer(),g=p.createBuffer(),_=p.createTexture(),v=()=>{p.isContextLost()||(p.deleteTexture(_),p.deleteBuffer(h),p.deleteBuffer(g),p.deleteProgram(m),p.getExtension(`WEBGL_lose_context`)?.loseContext())};try{for(let[e,t]of[[p.VERTEX_SHADER,s],[p.FRAGMENT_SHADER,c]]){let n=f(p,e,t);p.attachShader(m,n),p.deleteShader(n)}if(p.linkProgram(m),!p.getProgramParameter(m,p.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw v(),e}p.useProgram(m),p.enable(p.DEPTH_TEST),p.bindBuffer(p.ARRAY_BUFFER,h),p.bindBuffer(p.ELEMENT_ARRAY_BUFFER,g),p.bindTexture(p.TEXTURE_2D,_),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,1,1,0,p.RGBA,p.UNSIGNED_BYTE,new Uint8Array(4));let y=Object.fromEntries([`Size`,`Middle`,`Turn`,`Light`,`Main`,`Deep`,`Clay`,`Model`,`Finish`,`Dose`,`Mark`].map(e=>[e,p.getUniformLocation(m,`u`+e)])),b,x,S,C,w,T;function E(i,s,c,f,h=-1){if(p.isContextLost())return!1;let{shape:g,width:_,height:v,color:E,seed:D,finish:O}=i,k=f?.slices.length?f:null;if(x!==g||S!==i.model||w!==!!k){if(x=g,S=i.model,w=!!k,b=n(g,S),k){let e=a(b.dimensions),t=b.vertices.length/b.stride;if(t+e.vertices.length/b.stride>65535)throw Error(`Bowl surface too large`);let n=new Float32Array(b.vertices.length+e.vertices.length),r=new Uint16Array(b.indices.length+e.indices.length);n.set(b.vertices),n.set(e.vertices,b.vertices.length),r.set(b.indices),r.set(e.indices.map(e=>e+t),b.indices.length),p.bufferData(p.ARRAY_BUFFER,n,p.STATIC_DRAW),p.bufferData(p.ELEMENT_ARRAY_BUFFER,r,p.STATIC_DRAW),T=r.length}else p.bufferData(p.ARRAY_BUFFER,b.vertices,p.STATIC_DRAW),p.bufferData(p.ELEMENT_ARRAY_BUFFER,b.indices,p.STATIC_DRAW),T=b.indices.length;for(let[e,t,n]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let r=p.getAttribLocation(m,e);p.enableVertexAttribArray(r),p.vertexAttribPointer(r,t,p.FLOAT,!1,b.stride*4,n*4)}}let{centreY:A}=r(b.profile,i,c),j=b.dimensions;k&&C!==k&&p.texImage2D(p.TEXTURE_2D,0,p.RGBA,p.RGBA,p.UNSIGNED_BYTE,o(k)),C=k,k?.mode===`layers`?p.uniform4f(y.Dose,j.depth,k.slices[0].end/100,k.slices[1].end/100,h+1):p.uniform4f(y.Dose,0,0,0,h+1);let M=d(i,j),[N,P,F,I]=l[O]||l.glazed,[L,R,z]=e[E].map(e=>u(parseInt(e.slice(1),16)));return p.uniform2f(y.Size,_,v),p.uniform1f(y.Middle,A),p.uniform4f(y.Turn,Math.cos(s),Math.sin(s),Math.cos(c),Math.sin(c)),p.uniform3fv(y.Light,L),p.uniform3fv(y.Main,R),p.uniform3fv(y.Deep,z),p.uniform3fv(y.Clay,u(N)),p.uniform3f(y.Finish,P,F,I),p.uniform4fv(y.Mark,t(D)),p.uniform4f(y.Model,j.height,j.well,M,D%4093*.021),p.clear(p.COLOR_BUFFER_BIT|p.DEPTH_BUFFER_BIT),p.drawElements(p.TRIANGLES,T,p.UNSIGNED_SHORT,0),!0}return{paint:E,release:v,lost:()=>p.isContextLost()}}export{p as previewRenderer};