import{GLAZES as e,bowlScale as t,studioMark as n,vesselView as r}from"./hub-Dj9fP25O.js";var i={phunnel:[[80,22],[78,32],[74,42],[68,50],[60,56],[50,61],[42,64],[37,67],[35,72],[36,75],[39,77],[41,80],[41,84],[39,88],[35,91],[31,93],[29,97],[29,101],[35,126,2],[36,128,2],[36,130,2],[35,131,2],[37,135,2],[37,138,2]],turkish:[[74,19],[70,32],[63,46],[55,55],[44,64],[37,68],[34,73],[34,77],[35,79],[32,82],[29,83],[27,87],[26,100],[27,108],[30,120],[33,132],[36,135],[37,138],[36,140],[39,143],[39,146],[38,148]],killer:[[76.5,50],[76,54],[74,58],[71,61],[46,68],[39,70],[36,74],[35,78],[35,86],[36,87,6],[36,89,6],[35,90,2],[35,126,2,.19],[36,127,2],[36,131,2],[35,132,2],[37,139,2],[36,142,2]],classic:[[71,15],[68,29],[62,40],[55,48],[47,55],[34,62],[30,66],[27,71],[27,79],[30,85],[32,87],[32,90],[30,92],[28,94],[27,96],[28,106],[33,122],[39,133],[39,137],[38,139],[40,143],[40,146]],alien:[[85,15],[82,24],[77,31],[66,38],[42,44],[35,46],[31,49],[29,52],[27,58],[27,62],[30,65],[30,68],[27,71],[26,114,2],[27,116,6],[27,118,6],[27,120,2],[31,123,2],[31,126,2]],egyptian:[[72,16],[70,18],[69,23],[70,26],[69,29],[65,31],[64,39],[62,48],[54,57],[46,64],[36,69],[30,74],[29,79],[32,83],[32,88],[29,90],[28,97],[31,110],[36,121],[41,131],[43,138],[42,142],[43,144],[43,148]],vortex:[[77,22],[71,37],[63,49],[52,59],[35,65],[32,69],[31,72],[33,77],[35,83],[37,93],[37,98],[35,107],[31,115],[31,123],[34,135],[36,138],[36,142]],hybrid:[[78,23],[75,30],[68,40],[55,51],[42,58],[36,64],[38,69],[40,74],[40,82],[38,87],[34,92],[31,100],[32,117],[35,125],[36,128],[40,130],[41,133],[40,138]],other:[[78,16],[76,22],[74,24],[74,41,1,.18],[70,48],[63,54],[58,57],[39,62],[33,65],[31,70],[31,76],[36,78],[36,81],[32,83],[31,86],[30,111],[32,117],[36,122],[37,127],[36,130],[36,133]]};function a(e,t){let n=t.chimney;if(!n)return[];let r=e===`vortex`?-8:e===`alien`?0:-4;return e===`vortex`?[[0,r],[6,r+.5,5],[9,r+2,5],[11,r+5,5],[12,r+11,5],[13,r+17,5],[16,21,5]]:[[0,15],[n*.62,15,4],[n*.62,r+2,3],[n*.68,r+.6,5],[n*.76,r,5],[n*.88,r,5],[n*.96,r+.6,5],[n,r+2,5],[n,3,5],[n+1,7,5],[n+4,15,5]]}function o(e,t){let{radius:n,well:r,height:a}=t,o=i[e],s=o.at(-1)[0],c=e===`alien`?21:e===`killer`?45:39;return[[0,c],[r*.54,c,3],[r*.65,c-.6,3],[r*.76,c-3,3],[r-6,c-(e===`alien`?6:10),3],[r-2,14,3],[r,5,3],[r+.3,2,3],[r+1,.7],[r+2.7,0],[n-3.4,0],[n-1.6,.6],[n-.5,1.9],[n,3.8],[n,8],[n-.4,10],...o,[s-1,a-.45,2],[s-2,a,2],[0,a,4]]}function s(e){let t=e.replace(/-(s|m|l|mini|medium)(?=-|$)/g,``).replace(/-(glaze|clay|milk|white|gold)$/,``),n=/^oblako-(mono|solo)-/.test(t)?[4,-5,1]:/^oblako-glaze-/.test(t)?[1,1,3]:/^(oblako|alpaca|hookain)-/.test(t)?[2,-3,2]:/^(kong|darkside|alpha-hookah|st-bowls)-/.test(t)?[1,3,1]:/^(cosmo-bowl|japona|fox|harvik)-/.test(t)?[4,-2,3]:/^(ath|olla|werkbund|smokelab)-/.test(t)?[3,2,-1]:[2,-1,2],r=/facets|bolt|iron|razor|rock|stone|basalt/.test(t)?[-8,0]:/predator|strike|race|samurai|rampage/.test(t)?[-10,0]:/riflenaya|groot|taiga|pinecone/.test(t)?[16,0]:/mummy|mumiya/.test(t)?[1,Math.PI*10]:t===`olla-bowls-roma`?[10,Math.PI*4]:/dragon|lava|wave|flow|flora|venom|magma/.test(t)?[8,Math.PI*3]:/trio|saturn|classic|bochka|vintage/.test(t)?[0,Math.PI*6]:[0,0],i=0;for(let e of t)i=i*31+e.charCodeAt(0)>>>0;return{contour:n,carving:r,bead:.5+i%240/1e3,depth:1.6+(i>>>8)%24/10}}var c=(e,t,n)=>Math.max(0,1-((e-t)/n)**2)**2;function l(e,n,r,i){if(!t(r))return e;let{contour:[a,o,l],carving:[u,d],bead:f,depth:p}=s(r),m=e[0][1]+1,h=n-8,g=[];for(let[t,n]of e.entries()){let r=e[t-1],[s,_,v]=n;if(!r||_<=m||r[1]>=h||_<=r[1]){g.push(n);continue}let y=Math.max(r[1],m),b=e=>r[0]+(s-r[0])*(e-r[1])/(_-r[1]);y>r[1]&&g.push([b(y),y,v]);let x=Math.ceil((_-y)/5);for(let e=1;e<=x;e++){let t=y+(_-y)*e/x,n=b(t),r=Math.max(0,Math.min(1,(t-m)/(h-m))),s=n-a*c(r,.22,.22)+o*c(r,.55,.31)+l*c(r,.83,.17)+p*c(r,f,.077),S=Math.sin(Math.PI*r)**2,C=[s,t,v];!u&&d&&(C[0]-=S*1.8*(1-Math.cos(d*r))),u&&r>0&&r<1&&(C.radii=Float64Array.from({length:i},(e,t)=>{let n=2*Math.PI*t/i;if(u<0){let e=Math.PI/-u,t=n%(2*e)-e;return s*(1-S*(1-Math.cos(e)/Math.cos(t)))}return s-S*1.8*(1-Math.cos(u*n+d*r))})),g.push(C)}}return g}var u=80,d=7;function f(e,t,n){let r=t[1]-e[1],i=(t.radii?.[n]??t[0])-(e.radii?.[n]??e[0]),a=Math.hypot(r,i)||1;return[r/a,i/a]}function p(e,t){if(e[0]*t[0]+e[1]*t[1]<.45)return t;let n=e[0]+t[0],r=e[1]+t[1],i=Math.hypot(n,r);return[n/i,r/i]}function m(e,t=``){let n=r(e,!1),i=o(e,n),s=a(e,n);if(s.length){let e=i[0][1],t=s.at(-1)[0];e>s.at(-1)[1]&&s.push([t+2,e,5]),i[0]=[Math.min(t,n.well*.52),e,3]}let c=[],m=[];function h(e,t,n,r){let{radii:i}=e,a=t.length===1&&n.length===1&&p(t[0],n[0]),o=c.length/d;for(let o=0;o<u;o++){let s=2*Math.PI*o/u,l=Math.sin(s),d=Math.cos(s),f=i?.[o]??e[0],[m,h]=a||p(t[o]??t[0],n[o]??n[0]),g=i?m*(i[(o+u-1)%u]-i[(o+1)%u])/(2*f*Math.sin(2*Math.PI/u)):0,_=Math.sqrt(1+g*g);c.push(f*l,-e[1],f*d,(m*l+g*d)/_,h/_,(m*d-g*l)/_,r)}return o}for(let e of[l(i,n.height,t,u),s]){let t=e.slice(1).map((t,n)=>e[n].radii||t.radii?Array.from({length:u},(r,i)=>f(e[n],t,i)):[f(e[n],t)]);for(let[n,r]of t.entries()){let i=e[n+1][2]??1,a=h(e[n],t[n-1]||r,r,i),o=h(e[n+1],t[n+1]||r,r,i);for(let t=0;t<u;t++){let r=(t+1)%u;e[n][0]&&m.push(a+t,o+t,a+r),e[n+1][0]&&m.push(a+r,o+t,o+r)}}}return{vertices:new Float32Array(c),indices:new Uint16Array(m),stride:d,dimensions:n,profile:[...i,...s]}}function h(e,t,n){let r=Math.cos(n)*t.height,i=Math.sin(n)*t.width,a=1/0,o=-1/0;for(let[t,n]of e)a=Math.min(a,-n*r-t*i),o=Math.max(o,-n*r+t*i);return{centreY:(o+a)/2,span:o-a}}var g={clay:[10442296,39,.87,.43],red:[10569260,26,.76,.35],white:[13808791,46,.78,.43],porcelain:[13878710,74,.94,.94],glazed:[8536617,62,1,.95],stone:[6574678,34,.86,.56],glass:[4218464,170,.92,1.18],silicone:[3419704,170,.89,.14],dark:[3483434,29,.72,.4]},_=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function v({shape:e,model:t},n){return e===`vortex`?1:n.chimney?0:t===`japona-hookah-chasha`?4:e===`turkish`?6:e===`egyptian`?4:e===`killer`?-5:5}var y=`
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
}`;function b(t,r){let i=Object.fromEntries([`Light`,`Main`,`Deep`,`Clay`,`Model`,`Finish`,`Mark`].map(e=>[e,t.getUniformLocation(r,`u`+e)])),a;return(r,o)=>{if(a===r)return;let{color:s,seed:c,finish:l}=r,u=v(r,o),[d,f,p,m]=g[l]||g.glazed,[h,y,b]=e[s].map(e=>_(parseInt(e.slice(1),16)));t.uniform3fv(i.Light,h),t.uniform3fv(i.Main,y),t.uniform3fv(i.Deep,b),t.uniform3fv(i.Clay,_(d));let x=l===`glass`||l===`silicone`?0:l===`porcelain`?.42:1;t.uniform4f(i.Finish,f,p,m,x),t.uniform4fv(i.Mark,n(c)),t.uniform4f(i.Model,o.height,o.well,u,c%4093*.021),a=r}}export{m as bowlMesh,o as bowlProfile,h as cameraFrame,y as ceramicShader,b as ceramicUniforms,v as ventPattern};