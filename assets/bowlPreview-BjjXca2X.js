import{GLAZES as e,vesselView as t}from"./hub-C4Z5kky4.js";var n={phunnel:[[80,22],[78,32],[74,42],[68,50],[60,56],[50,61],[42,64],[37,67],[35,72],[36,75],[39,77],[41,80],[41,84],[39,88],[35,91],[31,93],[29,97],[29,101],[35,126,2],[36,128,2],[36,130,2],[35,131,2],[37,135,2],[37,138,2]],turkish:[[74,19],[70,32],[63,46],[55,55],[44,64],[37,68],[34,73],[34,77],[35,79],[32,82],[29,83],[27,87],[26,100],[27,108],[30,120],[33,132],[36,135],[37,138],[36,140],[39,143],[39,146],[38,148]],killer:[[76.5,50],[76,54],[74,58],[71,61],[46,68],[39,70],[36,74],[35,78],[35,86],[36,87,6],[36,89,6],[35,90,2],[35,126,2,.19],[36,127,2],[36,131,2],[35,132,2],[37,139,2],[36,142,2]],classic:[[71,15],[68,29],[62,40],[55,48],[47,55],[34,62],[30,66],[27,71],[27,79],[30,85],[32,87],[32,90],[30,92],[28,94],[27,96],[28,106],[33,122],[39,133],[39,137],[38,139],[40,143],[40,146]],alien:[[85,15],[82,24],[77,31],[66,38],[42,44],[35,46],[31,49],[29,52],[27,58],[27,62],[30,65],[30,68],[27,71],[26,114,2],[27,116,6],[27,118,6],[27,120,2],[31,123,2],[31,126,2]],egyptian:[[72,16],[70,18],[69,23],[70,26],[69,29],[65,31],[64,39],[62,48],[54,57],[46,64],[36,69],[30,74],[29,79],[32,83],[32,88],[29,90],[28,97],[31,110],[36,121],[41,131],[43,138],[42,142],[43,144],[43,148]],vortex:[[77,22],[71,37],[63,49],[52,59],[35,65],[32,69],[31,72],[33,77],[35,83],[37,93],[37,98],[35,107],[31,115],[31,123],[34,135],[36,138],[36,142]],hybrid:[[78,23],[75,30],[68,40],[55,51],[42,58],[36,64],[38,69],[40,74],[40,82],[38,87],[34,92],[31,100],[32,117],[35,125],[36,128],[40,130],[41,133],[40,138]],other:[[78,16],[76,22],[74,24],[74,41,1,.18],[70,48],[63,54],[58,57],[39,62],[33,65],[31,70],[31,76],[36,78],[36,81],[32,83],[31,86],[30,111],[32,117],[36,122],[37,127],[36,130],[36,133]]};function r(e,t){let n=t.chimney;if(!n)return[];let r=e===`vortex`?-8:e===`alien`?0:-4;return e===`vortex`?[[0,r],[6,r+.5,5],[9,r+2,5],[11,r+5,5],[12,r+11,5],[13,r+17,5],[16,21,5]]:[[0,15],[n*.62,15,4],[n*.62,r+2,3],[n*.68,r+.6,5],[n*.76,r,5],[n*.88,r,5],[n*.96,r+.6,5],[n,r+2,5],[n,3,5],[n+1,7,5],[n+4,15,5]]}function i(e,t){let{radius:r,well:i,height:a}=t,o=n[e],s=o.at(-1)[0],c=e===`alien`?21:e===`killer`?45:39;return[[0,c],[i*.54,c,3],[i*.65,c-.6,3],[i*.76,c-3,3],[i-6,c-(e===`alien`?6:10),3],[i-2,14,3],[i,5,3],[i+.3,2,3],[i+1,.7],[i+2.7,0],[r-3.4,0],[r-1.6,.6],[r-.5,1.9],[r,3.8],[r,8],[r-.4,10],...o,[s-1,a-.45,2],[s-2,a,2],[0,a,4]]}var a=80,o=7;function s(e,t){let n=t[1]-e[1],r=t[0]-e[0],i=Math.hypot(n,r)||1;return[n/i,r/i]}function c(e,t){if(e[0]*t[0]+e[1]*t[1]<.45)return t;let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r);return[n/i,r/i]}function l(e){let n=t(e,!1),l=i(e,n),u=r(e,n);if(u.length){let e=l[0][1],t=u.at(-1)[0];e>u.at(-1)[1]&&u.push([t+2,e,5]),l[0]=[Math.min(t,n.well*.52),e,3]}let d=[],f=[];function p([e,t],[n,r],i){let s=d.length/o;for(let o=0;o<a;o++){let s=2*Math.PI*o/a,c=Math.sin(s),l=Math.cos(s);d.push(e*c,-t,e*l,n*c,r,n*l,i)}return s}for(let e of[l,u]){let t=e.slice(1).map((t,n)=>s(e[n],t));for(let[n,r]of t.entries()){let i=e[n+1][2]??1,o=p(e[n],c(t[n-1]||r,r),i),s=p(e[n+1],c(t[n+1]||r,r),i);for(let t=0;t<a;t++){let r=(t+1)%a;e[n][0]&&f.push(o+t,s+t,o+r),e[n+1][0]&&f.push(o+r,s+t,s+r)}}}return{vertices:new Float32Array(d),indices:new Uint16Array(f),stride:o,dimensions:n,profile:[...l,...u]}}function u(e,t,n){let r=Math.cos(n)*t.height,i=Math.sin(n)*t.width,a=1/0,o=-1/0;for(let[t,n]of e)a=Math.min(a,-n*r-t*i),o=Math.max(o,-n*r+t*i);return{centreY:(o+a)/2,span:o-a}}var d=`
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
}`,f=`
precision highp float;
varying vec3 point, normal;
varying float surface;
uniform vec3 uLight, uMain, uDeep, uClay;
uniform vec4 uModel;
uniform vec3 uFinish;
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
void main() {
  vec3 N=normalize(normal);
  float h=-point.y, r=length(point.xz);
  float a=atan(point.x,point.z+.00001);
  float seed=uModel.w;
  vec2 uv=vec2(53.*a+seed,h);
  float rough=noise(uv*1.52);
  float trail=noise(uv*vec2(.21,.035));
  float wave=noise(uv*vec2(.06,.038));
  float dip=uFinish.x+sin(5.*a+seed)*4.5+sin(2.*a)*4.+trail*9.;
  float type=floor(surface+.5);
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
  gl_FragColor=vec4(rgb,1.);
}`,p={clay:[10442296,39,.87,.43],red:[10569260,26,.76,.35],white:[13808791,46,.78,.43],porcelain:[13878710,74,.94,.94],glazed:[8536617,62,1,.95],stone:[6574678,34,.86,.56],glass:[4218464,170,.92,1.18],silicone:[3419704,170,.89,.14],dark:[3483434,29,.72,.4]},m=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function h(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function g(t){let n=t.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!n)return null;let r=n.createProgram(),i=n.createBuffer(),a=n.createBuffer(),o=()=>{n.deleteBuffer(i),n.deleteBuffer(a),n.deleteProgram(r),n.getExtension(`WEBGL_lose_context`)?.loseContext()};try{for(let[e,t]of[[n.VERTEX_SHADER,d],[n.FRAGMENT_SHADER,f]]){let i=h(n,e,t);n.attachShader(r,i),n.deleteShader(i)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw o(),e}n.useProgram(r),n.enable(n.DEPTH_TEST),n.bindBuffer(n.ARRAY_BUFFER,i),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,a);let s=Object.fromEntries([`Size`,`Middle`,`Turn`,`Light`,`Main`,`Deep`,`Clay`,`Model`,`Finish`].map(e=>[e,n.getUniformLocation(r,`u`+e)])),c,g;function _(t,i,a){if(n.isContextLost())return!1;let{shape:o,width:d,height:f,color:h,seed:_,finish:v}=t;if(g!==o){g=o,c=l(o),n.bufferData(n.ARRAY_BUFFER,c.vertices,n.STATIC_DRAW),n.bufferData(n.ELEMENT_ARRAY_BUFFER,c.indices,n.STATIC_DRAW);for(let[e,t,i]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let a=n.getAttribLocation(r,e);n.enableVertexAttribArray(a),n.vertexAttribPointer(a,t,n.FLOAT,!1,c.stride*4,i*4)}}let{centreY:y}=u(c.profile,t,a),b=c.dimensions,x=o===`vortex`?1:b.chimney?0:o===`turkish`?6:o===`egyptian`?4:o===`killer`?-5:5,[S,C,w,T]=p[v]||p.glazed,[E,D,O]=e[h].map(e=>m(parseInt(e.slice(1),16)));return n.uniform2f(s.Size,d,f),n.uniform1f(s.Middle,y),n.uniform4f(s.Turn,Math.cos(i),Math.sin(i),Math.cos(a),Math.sin(a)),n.uniform3fv(s.Light,E),n.uniform3fv(s.Main,D),n.uniform3fv(s.Deep,O),n.uniform3fv(s.Clay,m(S)),n.uniform3f(s.Finish,C,w,T),n.uniform4f(s.Model,b.height,b.well,x,_%4093*.021),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.drawElements(n.TRIANGLES,c.indices.length,n.UNSIGNED_SHORT,0),!0}return{paint:_,release:o}}export{g as previewRenderer};