import{GLAZES as e,bowlScale as t,studioMark as n,vesselView as r}from"./hub-BvVdSenc.js";var i={phunnel:[[80,22],[78,32],[74,42],[68,50],[60,56],[50,61],[42,64],[37,67],[35,72],[36,75],[39,77],[41,80],[41,84],[39,88],[35,91],[31,93],[29,97],[29,101],[35,126,2],[36,128,2],[36,130,2],[35,131,2],[37,135,2],[37,138,2]],turkish:[[74,19],[70,32],[63,46],[55,55],[44,64],[37,68],[34,73],[34,77],[35,79],[32,82],[29,83],[27,87],[26,100],[27,108],[30,120],[33,132],[36,135],[37,138],[36,140],[39,143],[39,146],[38,148]],killer:[[76.5,50],[76,54],[74,58],[71,61],[46,68],[39,70],[36,74],[35,78],[35,86],[36,87,6],[36,89,6],[35,90,2],[35,126,2,.19],[36,127,2],[36,131,2],[35,132,2],[37,139,2],[36,142,2]],classic:[[71,15],[68,29],[62,40],[55,48],[47,55],[34,62],[30,66],[27,71],[27,79],[30,85],[32,87],[32,90],[30,92],[28,94],[27,96],[28,106],[33,122],[39,133],[39,137],[38,139],[40,143],[40,146]],alien:[[85,15],[82,24],[77,31],[66,38],[42,44],[35,46],[31,49],[29,52],[27,58],[27,62],[30,65],[30,68],[27,71],[26,114,2],[27,116,6],[27,118,6],[27,120,2],[31,123,2],[31,126,2]],egyptian:[[72,16],[70,18],[69,23],[70,26],[69,29],[65,31],[64,39],[62,48],[54,57],[46,64],[36,69],[30,74],[29,79],[32,83],[32,88],[29,90],[28,97],[31,110],[36,121],[41,131],[43,138],[42,142],[43,144],[43,148]],vortex:[[77,22],[71,37],[63,49],[52,59],[35,65],[32,69],[31,72],[33,77],[35,83],[37,93],[37,98],[35,107],[31,115],[31,123],[34,135],[36,138],[36,142]],hybrid:[[78,23],[75,30],[68,40],[55,51],[42,58],[36,64],[38,69],[40,74],[40,82],[38,87],[34,92],[31,100],[32,117],[35,125],[36,128],[40,130],[41,133],[40,138]],other:[[78,16],[76,22],[74,24],[74,41,1,.18],[70,48],[63,54],[58,57],[39,62],[33,65],[31,70],[31,76],[36,78],[36,81],[32,83],[31,86],[30,111],[32,117],[36,122],[37,127],[36,130],[36,133]]};function a(e,t){let n=t.chimney;if(!n)return[];let r=e===`vortex`?-8:e===`alien`?0:-4;return e===`vortex`?[[0,r],[6,r+.5,5],[9,r+2,5],[11,r+5,5],[12,r+11,5],[13,r+17,5],[16,21,5]]:[[0,15],[n*.62,15,4],[n*.62,r+2,3],[n*.68,r+.6,5],[n*.76,r,5],[n*.88,r,5],[n*.96,r+.6,5],[n,r+2,5],[n,3,5],[n+1,7,5],[n+4,15,5]]}function o(e,t){let{radius:n,well:r,height:a}=t,o=i[e],s=o.at(-1)[0],c=e===`alien`?21:e===`killer`?45:39;return[[0,c],[r*.54,c,3],[r*.65,c-.6,3],[r*.76,c-3,3],[r-6,c-(e===`alien`?6:10),3],[r-2,14,3],[r,5,3],[r+.3,2,3],[r+1,.7],[r+2.7,0],[n-3.4,0],[n-1.6,.6],[n-.5,1.9],[n,3.8],[n,8],[n-.4,10],...o,[s-1,a-.45,2],[s-2,a,2],[0,a,4]]}function s(e){let t=e.replace(/-(s|m|l|mini|medium)(?=-|$)/g,``).replace(/-(glaze|clay|milk|white|gold)$/,``),n=/^oblako-(mono|solo)-/.test(t)?[4,-5,1]:/^oblako-glaze-/.test(t)?[1,1,3]:/^(oblako|alpaca|hookain)-/.test(t)?[2,-3,2]:/^(kong|darkside|alpha-hookah|st-bowls)-/.test(t)?[1,3,1]:/^(cosmo-bowl|japona|fox|harvik)-/.test(t)?[4,-2,3]:/^(ath|olla|werkbund|smokelab)-/.test(t)?[3,2,-1]:[2,-1,2],r=/facets|bolt|iron|razor|rock|stone|basalt/.test(t)?[-8,0]:/predator|strike|race|samurai|rampage/.test(t)?[-10,0]:/riflenaya|groot|taiga|pinecone/.test(t)?[16,0]:/mummy|mumiya/.test(t)?[1,Math.PI*10]:t===`olla-bowls-roma`?[10,Math.PI*4]:/dragon|lava|wave|flow|flora|venom|magma/.test(t)?[8,Math.PI*3]:/trio|saturn|classic|bochka|vintage/.test(t)?[0,Math.PI*6]:[0,0],i=0;for(let e of t)i=i*31+e.charCodeAt(0)>>>0;return{contour:n,carving:r,bead:.5+i%240/1e3,depth:1.6+(i>>>8)%24/10}}var c=(e,t,n)=>Math.max(0,1-((e-t)/n)**2)**2;function l(e,n,r,i){if(!t(r))return e;let{contour:[a,o,l],carving:[u,d],bead:f,depth:p}=s(r),m=e[0][1]+1,h=n-8,g=[];for(let[t,n]of e.entries()){let r=e[t-1],[s,_,v]=n;if(!r||_<=m||r[1]>=h||_<=r[1]){g.push(n);continue}let y=Math.max(r[1],m),b=e=>r[0]+(s-r[0])*(e-r[1])/(_-r[1]);y>r[1]&&g.push([b(y),y,v]);let x=Math.ceil((_-y)/5);for(let e=1;e<=x;e++){let t=y+(_-y)*e/x,n=b(t),r=Math.max(0,Math.min(1,(t-m)/(h-m))),s=n-a*c(r,.22,.22)+o*c(r,.55,.31)+l*c(r,.83,.17)+p*c(r,f,.077),S=Math.sin(Math.PI*r)**2,C=[s,t,v];!u&&d&&(C[0]-=S*1.8*(1-Math.cos(d*r))),u&&r>0&&r<1&&(C.radii=Float64Array.from({length:i},(e,t)=>{let n=2*Math.PI*t/i;if(u<0){let e=Math.PI/-u,t=n%(2*e)-e;return s*(1-S*(1-Math.cos(e)/Math.cos(t)))}return s-S*1.8*(1-Math.cos(u*n+d*r))})),g.push(C)}}return g}var u=80,d=7;function f(e,t,n){let r=t[1]-e[1],i=(t.radii?.[n]??t[0])-(e.radii?.[n]??e[0]),a=Math.hypot(r,i)||1;return[r/a,i/a]}function p(e,t){if(e[0]*t[0]+e[1]*t[1]<.45)return t;let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r);return[n/i,r/i]}function m(e,t=``){let n=r(e,!1),i=o(e,n),s=a(e,n);if(s.length){let e=i[0][1],t=s.at(-1)[0];e>s.at(-1)[1]&&s.push([t+2,e,5]),i[0]=[Math.min(t,n.well*.52),e,3]}let c=[],m=[];function h(e,t,n,r){let{radii:i}=e,a=t.length===1&&n.length===1&&p(t[0],n[0]),o=c.length/d;for(let o=0;o<u;o++){let s=2*Math.PI*o/u,l=Math.sin(s),d=Math.cos(s),f=i?.[o]??e[0],[m,h]=a||p(t[o]??t[0],n[o]??n[0]),g=i?m*(i[(o+u-1)%u]-i[(o+1)%u])/(2*f*Math.sin(2*Math.PI/u)):0,_=Math.sqrt(1+g*g);c.push(f*l,-e[1],f*d,(m*l+g*d)/_,h/_,(m*d-g*l)/_,r)}return o}for(let e of[l(i,n.height,t,u),s]){let t=e.slice(1).map((t,n)=>e[n].radii||t.radii?Array.from({length:u},(r,i)=>f(e[n],t,i)):[f(e[n],t)]);for(let[n,r]of t.entries()){let i=e[n+1][2]??1,a=h(e[n],t[n-1]||r,r,i),o=h(e[n+1],t[n+1]||r,r,i);for(let t=0;t<u;t++){let r=(t+1)%u;e[n][0]&&m.push(a+t,o+t,a+r),e[n+1][0]&&m.push(a+r,o+t,o+r)}}}return{vertices:new Float32Array(c),indices:new Uint16Array(m),stride:d,dimensions:n,profile:[...i,...s]}}function h(e,t,n){let r=Math.cos(n)*t.height,i=Math.sin(n)*t.width,a=1/0,o=-1/0;for(let[t,n]of e)a=Math.min(a,-n*r-t*i),o=Math.max(o,-n*r+t*i);return{centreY:(o+a)/2,span:o-a}}var g=Math.PI*2;function _(e){let t=[],n=[],r=e.well+.15,i=e.chimney?e.chimney-1:0,a=813039,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function s(e,n,r,i,a,o,s){let c=Math.hypot(i,a,o);t.push(e,n,r,i/c,a/c,o/c,s)}for(let e=0;e<=15;e++){let t=i+(r-i)*e/15;for(let r=0;r<88;r++){let i=g*r/88,a=e*88+r,c=e*88+(r+1)%88,l=-4.1+(e&&e<15?o():0);s(t*Math.sin(i),l,t*Math.cos(i),o()-.5,1,o()-.5,7),e!==15&&(t&&n.push(a,c,a+88),n.push(a+88,c,c+88))}}let c=Math.round((r**2-i**2)*.22);for(let e=0;e<c;e++){let e=o()*g,a=Math.sqrt(i**2+(r**2-i**2)*o()),c=Math.min(i?a-i:r,r-a),l=Math.min(2.4+o()*5.4,c*.95);if(l<.6)continue;let u=Math.min(l*.47,.66+o()*1.48),d=a*Math.sin(e),f=a*Math.cos(e),p=-3.2+o()*2.2,m=8+o()*.44,h=o()*g,_=Math.cos(h),v=Math.sin(h),y=(o()-.5)*u,b=t.length/7;for(let e of[-1,0,1]){let t=e?l*.77:l;for(let n of[-1,1]){let r=e?e*u:y;s(d+_*t*n-v*r,p+(e?-.56:.48)+o()*.56,f+v*t*n+_*r,-e*v,1,e*_,m)}}for(let e of[b,b+2])n.push(e,e+2,e+1,e+1,e+2,e+3)}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function v({slices:e,view:t,mode:n}){let r=document.createElement(`canvas`);r.width=r.height=384;let i=r.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Bowl surface unavailable`);let a=[`#f00`,`#0f0`,`#00f`];if(i.fillStyle=a[n===`layers`?e.length-1:0],i.fillRect(0,0,r.width,r.height),n!==`layers`){let n=r.width/2,o=n/t.r;i.setTransform(o,0,0,o/t.tilt,n,n-t.cy*o/t.tilt),i.lineWidth=.4;for(let[t,n]of e.entries()){if(t===0)continue;let e=new Path2D(n.d);i.fillStyle=i.strokeStyle=a[t],i.fill(e),i.stroke(e)}}return r}var y=`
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
}`,b=`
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
}`,x={clay:[10442296,39,.87,.43],red:[10569260,26,.76,.35],white:[13808791,46,.78,.43],porcelain:[13878710,74,.94,.94],glazed:[8536617,62,1,.95],stone:[6574678,34,.86,.56],glass:[4218464,170,.92,1.18],silicone:[3419704,170,.89,.14],dark:[3483434,29,.72,.4]},S=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function C({shape:e,model:t},n){return e===`vortex`?1:n.chimney?0:t===`japona-hookah-chasha`?4:e===`turkish`?6:e===`egyptian`?4:e===`killer`?-5:5}function w(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function T(t){let r=t.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!r)return null;let i=r.createProgram(),a=r.createBuffer(),o=r.createBuffer(),s=r.createTexture(),c=()=>{r.isContextLost()||(r.deleteTexture(s),r.deleteBuffer(a),r.deleteBuffer(o),r.deleteProgram(i),r.getExtension(`WEBGL_lose_context`)?.loseContext())};try{for(let[e,t]of[[r.VERTEX_SHADER,y],[r.FRAGMENT_SHADER,b]]){let n=w(r,e,t);r.attachShader(i,n),r.deleteShader(n)}if(r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw c(),e}r.useProgram(i),r.enable(r.DEPTH_TEST),r.bindBuffer(r.ARRAY_BUFFER,a),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,o),r.bindTexture(r.TEXTURE_2D,s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array(4));let l=Object.fromEntries([`Size`,`Middle`,`Turn`,`Light`,`Main`,`Deep`,`Clay`,`Model`,`Finish`,`Dose`,`Mark`].map(e=>[e,r.getUniformLocation(i,`u`+e)])),u,d,f,p,g,T;function E(t,a,o,s,c=-1){if(r.isContextLost())return!1;let{shape:y,width:b,height:w,color:E,seed:D,finish:O}=t,k=s?.slices.length?s:null;if(d!==y||f!==t.model||g!==!!k){if(d=y,f=t.model,g=!!k,u=m(y,f),k){let e=_(u.dimensions),t=u.vertices.length/u.stride;if(t+e.vertices.length/u.stride>65535)throw Error(`Bowl surface too large`);let n=new Float32Array(u.vertices.length+e.vertices.length),i=new Uint16Array(u.indices.length+e.indices.length);n.set(u.vertices),n.set(e.vertices,u.vertices.length),i.set(u.indices),i.set(e.indices.map(e=>e+t),u.indices.length),r.bufferData(r.ARRAY_BUFFER,n,r.STATIC_DRAW),r.bufferData(r.ELEMENT_ARRAY_BUFFER,i,r.STATIC_DRAW),T=i.length}else r.bufferData(r.ARRAY_BUFFER,u.vertices,r.STATIC_DRAW),r.bufferData(r.ELEMENT_ARRAY_BUFFER,u.indices,r.STATIC_DRAW),T=u.indices.length;for(let[e,t,n]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let a=r.getAttribLocation(i,e);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,t,r.FLOAT,!1,u.stride*4,n*4)}}let{centreY:A}=h(u.profile,t,o),j=u.dimensions;k&&p!==k&&r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,v(k)),p=k,k?.mode===`layers`?r.uniform4f(l.Dose,j.depth,k.slices[0].end/100,k.slices[1].end/100,c+1):r.uniform4f(l.Dose,0,0,0,c+1);let M=C(t,j),[N,P,F,I]=x[O]||x.glazed,[L,R,z]=e[E].map(e=>S(parseInt(e.slice(1),16)));return r.uniform2f(l.Size,b,w),r.uniform1f(l.Middle,A),r.uniform4f(l.Turn,Math.cos(a),Math.sin(a),Math.cos(o),Math.sin(o)),r.uniform3fv(l.Light,L),r.uniform3fv(l.Main,R),r.uniform3fv(l.Deep,z),r.uniform3fv(l.Clay,S(N)),r.uniform3f(l.Finish,P,F,I),r.uniform4fv(l.Mark,n(D)),r.uniform4f(l.Model,j.height,j.well,M,D%4093*.021),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.drawElements(r.TRIANGLES,T,r.UNSIGNED_SHORT,0),!0}return{paint:E,release:c,lost:()=>r.isContextLost()}}export{T as previewRenderer};