import{GLAZES as e,bowlScale as t,studioMark as n,vesselView as r}from"./hub-DUMLZDfX.js";var i={phunnel:[[80,22],[78,32],[74,42],[68,50],[60,56],[50,61],[42,64],[37,67],[35,72],[36,75],[39,77],[41,80],[41,84],[39,88],[35,91],[31,93],[29,97],[29,101],[35,126,2],[36,128,2],[36,130,2],[35,131,2],[37,135,2],[37,138,2]],turkish:[[74,19],[70,32],[63,46],[55,55],[44,64],[37,68],[34,73],[34,77],[35,79],[32,82],[29,83],[27,87],[26,100],[27,108],[30,120],[33,132],[36,135],[37,138],[36,140],[39,143],[39,146],[38,148]],killer:[[76.5,50],[76,54],[74,58],[71,61],[46,68],[39,70],[36,74],[35,78],[35,86],[36,87,6],[36,89,6],[35,90,2],[35,126,2,.19],[36,127,2],[36,131,2],[35,132,2],[37,139,2],[36,142,2]],classic:[[71,15],[68,29],[62,40],[55,48],[47,55],[34,62],[30,66],[27,71],[27,79],[30,85],[32,87],[32,90],[30,92],[28,94],[27,96],[28,106],[33,122],[39,133],[39,137],[38,139],[40,143],[40,146]],alien:[[85,15],[82,24],[77,31],[66,38],[42,44],[35,46],[31,49],[29,52],[27,58],[27,62],[30,65],[30,68],[27,71],[26,114,2],[27,116,6],[27,118,6],[27,120,2],[31,123,2],[31,126,2]],egyptian:[[72,16],[70,18],[69,23],[70,26],[69,29],[65,31],[64,39],[62,48],[54,57],[46,64],[36,69],[30,74],[29,79],[32,83],[32,88],[29,90],[28,97],[31,110],[36,121],[41,131],[43,138],[42,142],[43,144],[43,148]],vortex:[[77,22],[71,37],[63,49],[52,59],[35,65],[32,69],[31,72],[33,77],[35,83],[37,93],[37,98],[35,107],[31,115],[31,123],[34,135],[36,138],[36,142]],hybrid:[[78,23],[75,30],[68,40],[55,51],[42,58],[36,64],[38,69],[40,74],[40,82],[38,87],[34,92],[31,100],[32,117],[35,125],[36,128],[40,130],[41,133],[40,138]],other:[[78,16],[76,22],[74,24],[74,41,1,.18],[70,48],[63,54],[58,57],[39,62],[33,65],[31,70],[31,76],[36,78],[36,81],[32,83],[31,86],[30,111],[32,117],[36,122],[37,127],[36,130],[36,133]]};function a(e,t){let n=t.chimney;if(!n)return[];let r=e===`vortex`?-8:e===`alien`?0:-4;return e===`vortex`?[[0,r],[6,r+.5,5],[9,r+2,5],[11,r+5,5],[12,r+11,5],[13,r+17,5],[16,21,5]]:[[0,15],[n*.62,15,4],[n*.62,r+2,3],[n*.68,r+.6,5],[n*.76,r,5],[n*.88,r,5],[n*.96,r+.6,5],[n,r+2,5],[n,3,5],[n+1,7,5],[n+4,15,5]]}function o(e,t){let{radius:n,well:r,height:a}=t,o=i[e],s=o.at(-1)[0],c=e===`alien`?21:e===`killer`?45:39;return[[0,c],[r*.54,c,3],[r*.65,c-.6,3],[r*.76,c-3,3],[r-6,c-(e===`alien`?6:10),3],[r-2,14,3],[r,5,3],[r+.3,2,3],[r+1,.7],[r+2.7,0],[n-3.4,0],[n-1.6,.6],[n-.5,1.9],[n,3.8],[n,8],[n-.4,10],...o,[s-1,a-.45,2],[s-2,a,2],[0,a,4]]}function s(e){let t=e.replace(/-(s|m|l|mini|medium)(?=-|$)/g,``).replace(/-(glaze|clay|milk|white|gold)$/,``),n=/^oblako-(mono|solo)-/.test(t)?[4,-5,1]:/^oblako-glaze-/.test(t)?[1,1,3]:/^(oblako|alpaca|hookain)-/.test(t)?[2,-3,2]:/^(kong|darkside|alpha-hookah|st-bowls)-/.test(t)?[1,3,1]:/^(cosmo-bowl|japona|fox|harvik)-/.test(t)?[4,-2,3]:/^(ath|olla|werkbund|smokelab)-/.test(t)?[3,2,-1]:[2,-1,2],r=/facets|bolt|iron|razor|rock|stone|basalt/.test(t)?[-8,0]:/predator|strike|race|samurai|rampage/.test(t)?[-10,0]:/riflenaya|groot|taiga|pinecone/.test(t)?[16,0]:/mummy|mumiya/.test(t)?[1,Math.PI*10]:t===`olla-bowls-roma`?[10,Math.PI*4]:/dragon|lava|wave|flow|flora|venom|magma/.test(t)?[8,Math.PI*3]:/trio|saturn|classic|bochka|vintage/.test(t)?[0,Math.PI*6]:[0,0],i=0;for(let e of t)i=i*31+e.charCodeAt(0)>>>0;return{contour:n,carving:r,bead:.5+i%240/1e3,depth:1.6+(i>>>8)%24/10}}var c=(e,t,n)=>Math.max(0,1-((e-t)/n)**2)**2;function l(e,n,r,i){if(!t(r))return e;let{contour:[a,o,l],carving:[u,d],bead:f,depth:p}=s(r),m=e[0][1]+1,h=n-8,g=[];for(let[t,n]of e.entries()){let r=e[t-1],[s,_,v]=n;if(!r||_<=m||r[1]>=h||_<=r[1]){g.push(n);continue}let y=Math.max(r[1],m),b=e=>r[0]+(s-r[0])*(e-r[1])/(_-r[1]);y>r[1]&&g.push([b(y),y,v]);let x=Math.ceil((_-y)/5);for(let e=1;e<=x;e++){let t=y+(_-y)*e/x,n=b(t),r=Math.max(0,Math.min(1,(t-m)/(h-m))),s=n-a*c(r,.22,.22)+o*c(r,.55,.31)+l*c(r,.83,.17)+p*c(r,f,.077),S=Math.sin(Math.PI*r)**2,C=[s,t,v];!u&&d&&(C[0]-=S*1.8*(1-Math.cos(d*r))),u&&r>0&&r<1&&(C.radii=Float64Array.from({length:i},(e,t)=>{let n=2*Math.PI*t/i;if(u<0){let e=Math.PI/-u,t=n%(2*e)-e;return s*(1-S*(1-Math.cos(e)/Math.cos(t)))}return s-S*1.8*(1-Math.cos(u*n+d*r))})),g.push(C)}}return g}var u=80,d=7;function f(e,t,n){let r=t[1]-e[1],i=(t.radii?.[n]??t[0])-(e.radii?.[n]??e[0]),a=Math.hypot(r,i)||1;return[r/a,i/a]}function p(e,t){if(e[0]*t[0]+e[1]*t[1]<.45)return t;let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r);return[n/i,r/i]}function m(e,t=``){let n=r(e,!1),i=o(e,n),s=a(e,n);if(s.length){let e=i[0][1],t=s.at(-1)[0];e>s.at(-1)[1]&&s.push([t+2,e,5]),i[0]=[Math.min(t,n.well*.52),e,3]}let c=[],m=[];function h(e,t,n,r){let{radii:i}=e,a=t.length===1&&n.length===1&&p(t[0],n[0]),o=c.length/d;for(let o=0;o<u;o++){let s=2*Math.PI*o/u,l=Math.sin(s),d=Math.cos(s),f=i?.[o]??e[0],[m,h]=a||p(t[o]??t[0],n[o]??n[0]),g=i?m*(i[(o+u-1)%u]-i[(o+1)%u])/(2*f*Math.sin(2*Math.PI/u)):0,_=Math.sqrt(1+g*g);c.push(f*l,-e[1],f*d,(m*l+g*d)/_,h/_,(m*d-g*l)/_,r)}return o}for(let e of[l(i,n.height,t,u),s]){let t=e.slice(1).map((t,n)=>e[n].radii||t.radii?Array.from({length:u},(r,i)=>f(e[n],t,i)):[f(e[n],t)]);for(let[n,r]of t.entries()){let i=e[n+1][2]??1,a=h(e[n],t[n-1]||r,r,i),o=h(e[n+1],t[n+1]||r,r,i);for(let t=0;t<u;t++){let r=(t+1)%u;e[n][0]&&m.push(a+t,o+t,a+r),e[n+1][0]&&m.push(a+r,o+t,o+r)}}}return{vertices:new Float32Array(c),indices:new Uint16Array(m),stride:d,dimensions:n,profile:[...i,...s]}}function h(e,t,n){let r=Math.cos(n)*t.height,i=Math.sin(n)*t.width,a=1/0,o=-1/0;for(let[t,n]of e)a=Math.min(a,-n*r-t*i),o=Math.max(o,-n*r+t*i);return{centreY:(o+a)/2,span:o-a}}var g={clay:[10442296,39,.87,.43],red:[10569260,26,.76,.35],white:[13808791,46,.78,.43],porcelain:[13878710,74,.94,.94],glazed:[8536617,62,1,.95],stone:[6574678,34,.86,.56],glass:[4218464,170,.92,1.18],silicone:[3419704,170,.89,.14],dark:[3483434,29,.72,.4]},_=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function v({shape:e,model:t},n){return e===`vortex`?1:n.chimney?0:t===`japona-hookah-chasha`?4:e===`turkish`?6:e===`egyptian`?4:e===`killer`?-5:5}var y=`
uniform vec3 uLight, uMain, uDeep, uClay;
uniform vec4 uModel, uMark;
uniform vec4 uFinish;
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
vec3 ceramicColor(vec3 p, vec3 n, float type, float a, float h, float r) {
  float seed=uModel.w;
  // Project clay pores in object space. This keeps the lip from stretching
  // a radial row of flecks across the wheel when it is seen from above.
  vec2 radial=p.xz/max(r,.7*uModel.y);
  float row=h*1.42;
  vec2 cell=p.xz*1.27+floor(row)*19.;
  float t=fract(row);
  float grain=(mix(noise(cell),noise(cell+19.),t*t*(3.-2.*t))-.5)*uFinish.w;
  float trail=noise(radial*12.+seed+h*vec2(.019,.032));
  float wave=noise(radial*3.7+seed+h*vec2(-.04,.022));
  float throwing=sin(h*2.2+trail*.46)*uFinish.w;
  float dip=uFinish.x+sin(5.*a+seed)*4.5+sin(2.*a)*4.+trail*9.;
  bool inside=type==3.;
  bool chimney=type==5.;
  bool brass=type==6.;
  float coat=(inside||chimney)?1.:1.-smoothstep(dip-1.,dip+.25,h);
  float smoothness=mix(.055,uFinish.z,coat);
  float pore=1.-smoothstep(-.43,-.22,grain);
  float height=h/uModel.x;
  vec3 clay=uClay*(1.+grain*.22+throwing*.078+.13*(wave-.5)-.105*pore);
  // Pooled colour, a rolled bright rim and a darker bead at the glaze line.
  float flow=.21+.49*wave+.36*trail+.09*grain+.07*cos(3.*a+seed);
  flow+=.22*(1.-smoothstep(.0,7.,h))-.23*smoothstep(14.,55.,h);
  if (inside||chimney) flow=mix(flow,.61,.45);
  vec3 slip=mix(mix(uDeep,uMain,smoothstep(.22,.62,flow)),uLight,smoothstep(.58,1.,flow)*.88);
  float line=(inside||chimney)?0.:soft(h-dip+1.5,1.15);
  slip*=1.-.33*line-.105*pore;
  vec3 color=mix(clay,slip,uFinish.y*coat);
  // Cut a shallow groove around the foot and catch light on its lower edge.
  float cut=h-uModel.x*.88;
  float groove=1.-smoothstep(.45,1.45,abs(cut));
  color*=1.-.42*groove+.17*soft(cut-1.6,.72);
  color=mix(color,mix(uMain,uLight,.3),.73*(1.-smoothstep(.15,.69,abs(cut))));
  if (brass) { color=vec3(.94,.63,.24); smoothness=.85; }
  // Two studio panels. The narrow highlights follow the contour; the clay
  // remains diffuse below the glaze. Shade the shoulder recess and the foot.
  float side=1.-smoothstep(.48,.89,abs(n.y));
  float reflection=n.x+.085*n.y+.012*grain+.028*(wave-.5);
  float panel=1.-smoothstep(.04,.21,abs(reflection+.53));
  float strip=1.-smoothstep(.005,.04,abs(reflection+.41));
  float kicker=1.-smoothstep(.011,.068,abs(reflection-.77));
  float rim=1.-smoothstep(.0,.42,n.z);
  float rolled=1.-smoothstep(.015,.12,abs(n.y-.61));
  float diffuse=.42+.72*max(0.,dot(n,vec3(-.69,.55,.47)))+.17*max(0.,n.x);
  float pocket=soft(height-.48,.098)*(1.-smoothstep(.45,.77,r/uModel.y));
  float shade=(1.-.42*pocket)*(1.-.37*smoothstep(.94,1.,height));
  vec3 rgb=color*diffuse*shade;
  rgb+=vec3(.8,.96,1.)*(.29*panel+.56*strip)*side*smoothness;
  rgb+=vec3(1.,.79,.53)*(.48*kicker*side*smoothness+.09*max(0.,n.x));
  rgb+=vec3(.65,.94,1.)*(rim*(.1+.18*smoothness)+.34*rolled*smoothness);
  rgb+=vec3(1.,.89,.71)*smoothstep(.36,.49,grain)*.16*smoothness;
  if (inside) rgb*=1.-.4*smoothstep(3.,39.,h);
  if (type==4.) rgb*=.055;
  float bore=99.;
  if (inside && abs(uModel.z)>1.) {
    float stepA=6.2831853/abs(uModel.z);
    float d=a-stepA*floor(a/stepA+.5);
    bore=length(vec2(r*sin(d),r*cos(d)-uModel.y*.37));
    if (uModel.z>0.) bore=min(bore,r);
  }
  if (chimney && uModel.z==1.) bore=length(vec2((h-2.)*1.48,sin(a*3.)*10.));
  rgb=rgb*(.052+.948*smoothstep(3.8,5.3,bore))+.075*(1.-smoothstep(.15,.83,abs(bore-5.3)));
  // The same four inlaid strokes seen in the recipe. A cylindrical
  // projection keeps them attached to the foot as it turns.
  float mh=h-uModel.x+23.;
  if(uMark.x>0. && abs(a)<.39 && mh>-14. && mh<4.) {
    float x=30.*a;
    float below=soft(mh-1.3+.012*x*x,.85)*(1.-smoothstep(9.,10.4,abs(x)));
    vec4 dx=vec4(x)+vec4(6.,2.,-2.,-6.)+vec4(mh+2.)/uMark;
    vec4 strokes=exp(-dx*dx*1.35)*(1.-smoothstep(vec4(.1),vec4(1.),abs(mh+2.+uMark*.5)-uMark*.5));
    float gold=clamp(below+dot(strokes,vec4(1.)),0.,1.);
    rgb=mix(rgb,vec3(1.,.76,.39)*(.48+.62*diffuse),gold*.96);
  }
  return rgb;
}`;function b(t,r){let i=Object.fromEntries([`Light`,`Main`,`Deep`,`Clay`,`Model`,`Finish`,`Mark`].map(e=>[e,t.getUniformLocation(r,`u`+e)])),a;return(r,o)=>{if(a===r)return;let{color:s,seed:c,finish:l}=r,u=v(r,o),[d,f,p,m]=g[l]||g.glazed,[h,y,b]=e[s].map(e=>_(parseInt(e.slice(1),16)));t.uniform3fv(i.Light,h),t.uniform3fv(i.Main,y),t.uniform3fv(i.Deep,b),t.uniform3fv(i.Clay,_(d));let x=l===`glass`||l===`silicone`?0:l===`porcelain`?.42:1;t.uniform4f(i.Finish,f,p,m,x),t.uniform4fv(i.Mark,n(c)),t.uniform4f(i.Model,o.height,o.well,u,c%4093*.021),a=r}}var x=.15,S=Math.PI*2;function C(e){let t=[],n=[],r=e.well+x,i=e.chimney?e.chimney-1:0,a=813039,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function s(e,n,r,i,a,o,s){let c=Math.hypot(i,a,o);t.push(e,n,r,i/c,a/c,o/c,s)}for(let e=0;e<=15;e++){let t=i+(r-i)*e/15;for(let r=0;r<88;r++){let i=S*r/88,a=e*88+r,c=e*88+(r+1)%88,l=-4.1+(e&&e<15?o():0);s(t*Math.sin(i),l,t*Math.cos(i),o()-.5,1,o()-.5,7),e!==15&&(t&&n.push(a,c,a+88),n.push(a+88,c,c+88))}}let c=Math.round((r**2-i**2)*.22);for(let e=0;e<c;e++){let e=o()*S,a=Math.sqrt(i**2+(r**2-i**2)*o()),c=Math.min(i?a-i:r,r-a),l=Math.min(2.4+o()*5.4,c*.95);if(l<.6)continue;let u=Math.min(l*.47,.66+o()*1.48),d=a*Math.sin(e),f=a*Math.cos(e),p=-3.2+o()*2.2,m=8+o()*.44,h=o()*S,g=Math.cos(h),_=Math.sin(h),v=(o()-.5)*u,y=t.length/7;for(let e of[-1,0,1]){let t=e?l*.77:l;for(let n of[-1,1]){let r=e?e*u:v;s(d+g*t*n-_*r,p+(e?-.56:.48)+o()*.56,f+_*t*n+g*r,-e*_,1,e*g,m)}}for(let e of[y,y+2])n.push(e,e+2,e+1,e+1,e+2,e+3)}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function w(e,t){let n=e.map(({start:e,end:n})=>(n-e)*(t-3)/100),r=(e,t)=>Math.max(.001,Math.min(t,e*.24)),i=(e,t)=>4/Math.max(.001,Math.min(4,e,t));return[r(n[0],1.5),r(n.at(-1),1.7),i(n[0],n[1]),n.length===3?i(n[1],n[2]):1]}function T(e,t,n){let r=e[n];if(!r)return[0,0,0,0];let i=(t-3)/100,a=(r.end-r.start)*i;if(a>=3)return[0,0,0,0];let o=Number.parseInt(r.ink.slice(1),16),s=Math.min(1,(3-a)/2)/255,c=t-(r.start+r.end)*.5*i;return[(o>>16)*s,(o>>8&255)*s,(o&255)*s,c]}function E({slices:e,view:t,mode:n}){let r=document.createElement(`canvas`);r.width=r.height=n===`layers`?1:384;let i=r.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Bowl surface unavailable`);let a=[`#f00`,`#0f0`,`#00f`];if(n===`layers`)i.fillStyle=a[e.length-1],i.fillRect(0,0,r.width,r.height);else{let o=r.width/2,s=o/t.r;n===`compote`&&i.setTransform(s,0,0,s/t.tilt,o,o-t.cy*s/t.tilt),i.globalCompositeOperation=`lighter`;for(let[t,r]of e.entries())i.fillStyle=a[t],n===`sectors`?(i.beginPath(),i.moveTo(o,o),i.arc(o,o,o*1.5,r.begin-Math.PI/2,r.end-Math.PI/2),i.closePath(),i.fill()):i.fill(new Path2D(r.d))}return r}var D=`
attribute vec3 aPoint;
attribute vec3 aNormal;
attribute float aSurface;
uniform vec2 uSize;
uniform vec4 uTurn;
uniform float uMiddle;
uniform vec3 uCrop;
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
  vec2 film=vec2(pos.x,pos.y-uMiddle)/103.;
  gl_Position=vec4(film*uCrop.x+uCrop.yz,-pos.z/256.,1.);
}`,O=`
precision highp float;
varying vec3 point, normal;
varying float surface;
uniform sampler2D uMap;
uniform vec4 uDose, uEdges, uGuide;
uniform vec4 uTurn;
${y}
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
    vec3 shares=texture2D(uMap,.5+point.xz/(2.*(uModel.y+${x}))).rgb;
    float paper=type==8. ? (surface-8.)-.1 : -.28;
    vec3 result=ingredient(shares,point.xz,N,(4.-h)/4.,paper);
    result*=1.-.56*smoothstep(uModel.y-7.,uModel.y,r);
    if(uModel.z==0.||uModel.z==1.) result*=.58+.42*smoothstep(14.,21.,r);
    gl_FragColor=vec4(result,1.);
    return;
  }
  float a=atan(point.x,point.z+.00001);
  vec3 rgb=ceramicColor(point,N,type,a,h,r);
  if(uDose.x>0. && h>=3. && h<=uDose.x && r>uModel.y*.6 && type!=3.) {
    // Reveal the proportions through the front, retaining a ceramic rim
    // and both edges of the wall even while the vessel rotates.
    float front=dot(point.xz,vec2(-uTurn.y,uTurn.x))/r;
    float window=smoothstep(.39,.46,front)*smoothstep(3.,3.+uEdges.y,h)
      *smoothstep(0.,uEdges.x,uDose.x-h);
    // Keep the true recipe boundaries, with a one-texel transition at 640px.
    vec2 delta=vec2(uDose.x-h)-uDose.yz*(uDose.x-3.);
    vec2 above=clamp(.5+delta*(640./206.),0.,1.);
    vec3 shares=vec3(1.-above.x,above.x-above.y,above.y);
    vec2 gaps=abs(delta)*uEdges.zw;
    float line=min(gaps.x,gaps.y);
    float contrast=1./(gaps.x<gaps.y ? uEdges.z : uEdges.w);
    vec2 uv=vec2(53.*a+uModel.w,h);
    float mottling=noise(uv*vec2(.19,.29))-.5;
    vec3 cut=ingredient(shares,uv,N,.38,.06+.52*mottling);
    cut*=.59+.41*smoothstep(.36,.79,front);
    cut=mix(cut,vec3(.18,.09,.07),contrast*.84*(1.-smoothstep(.08,.75,line)));
    cut+=vec3(.92,.9,.77)*contrast*.28*soft(line-.86,.32);
    rgb=mix(rgb,cut,window*.97);
    if(uGuide.w>0.) {
      float d=h-uGuide.w;
      float strength=max(max(uGuide.r,uGuide.g),uGuide.b);
      float marker=(.33*soft(d,2.2)+.67*soft(d,.72))*smoothstep(.44,.55,front);
      rgb+=(uGuide.rgb-strength*rgb)*marker;
    }
  }
  gl_FragColor=vec4(rgb,1.);
}`;function k(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function A(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!t)return null;let n=t.createProgram(),r=t.createBuffer(),i=t.createBuffer(),a=t.createTexture(),o=()=>{t.isContextLost()||(t.deleteTexture(a),t.deleteBuffer(r),t.deleteBuffer(i),t.deleteProgram(n),t.getExtension(`WEBGL_lose_context`)?.loseContext())};try{for(let[e,r]of[[t.VERTEX_SHADER,D],[t.FRAGMENT_SHADER,O]]){let i=k(t,e,r);t.attachShader(n,i),t.deleteShader(i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw o(),e}t.useProgram(n),t.enable(t.DEPTH_TEST),t.bindBuffer(t.ARRAY_BUFFER,r),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,i),t.bindTexture(t.TEXTURE_2D,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4));let s=b(t,n),c=Object.fromEntries([`Size`,`Middle`,`Turn`,`Dose`,`Edges`,`Guide`,`Crop`].map(e=>[e,t.getUniformLocation(n,`u`+e)])),l,u,d,f,p,g,_;function v(e,r,i,a,o=-1,v){if(t.isContextLost())return!1;let{shape:y,width:b,height:S}=e,D=a?.slices.length?a:null;if(u!==y||d!==e.model||g!==!!D){if(u=y,d=e.model,g=!!D,l=m(y,d),D){let e=C(l.dimensions),n=l.vertices.length/l.stride;if(n+e.vertices.length/l.stride>65535)throw Error(`Bowl surface too large`);let r=new Float32Array(l.vertices.length+e.vertices.length),i=new Uint16Array(l.indices.length+e.indices.length);r.set(l.vertices),r.set(e.vertices,l.vertices.length),i.set(l.indices),i.set(e.indices.map(e=>e+n),l.indices.length),t.bufferData(t.ARRAY_BUFFER,r,t.STATIC_DRAW),t.bufferData(t.ELEMENT_ARRAY_BUFFER,i,t.STATIC_DRAW),_=i.length}else t.bufferData(t.ARRAY_BUFFER,l.vertices,t.STATIC_DRAW),t.bufferData(t.ELEMENT_ARRAY_BUFFER,l.indices,t.STATIC_DRAW),_=l.indices.length;for(let[e,r,i]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let a=t.getAttribLocation(n,e);t.enableVertexAttribArray(a),t.vertexAttribPointer(a,r,t.FLOAT,!1,l.stride*4,i*4)}}let{centreY:O}=h(l.profile,e,i),k=l.dimensions;if(D&&f!==D&&(D.mode===`layers`&&t.uniform4fv(c.Edges,w(D.slices,k.depth)),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,E(D))),D?.mode===`layers`){(D!==f||o!==p)&&t.uniform4fv(c.Guide,T(D.slices,k.depth,o));let e=D.slices.length===3?D.slices[1].end/100:2;t.uniform4f(c.Dose,k.depth,D.slices[0].end/100,e,o+1)}else t.uniform4f(c.Dose,0,0,0,o+1);if(f=D,p=o,s(e,k),t.uniform2f(c.Size,b,S),t.uniform1f(c.Middle,O),v){let{scale:e,x:n,y:a}=v.project(r,i,O,k,x);t.uniform3f(c.Crop,e,n*2,-a*2)}else t.uniform3f(c.Crop,1,0,0);return t.uniform4f(c.Turn,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i)),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_SHORT,0),!0}return{paint:v,release:o,lost:()=>t.isContextLost()}}export{A as previewRenderer,v as ventPattern};