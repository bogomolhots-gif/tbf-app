import{bowlMesh as e,cameraFrame as t,ceramicShader as n,ceramicUniforms as r}from"./bowlMaterial-Bl_qB3by.js";var i=.15,a=Math.PI*2;function o(e){let t=[],n=[],r=e.well+i,o=e.chimney?e.chimney-1:0,s=813039,c=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function l(e,n,r,i,a,o,s){let c=Math.hypot(i,a,o);t.push(e,n,r,i/c,a/c,o/c,s)}for(let e=0;e<=15;e++){let t=o+(r-o)*e/15;for(let r=0;r<88;r++){let i=a*r/88,o=e*88+r,s=e*88+(r+1)%88,u=-4.1+(e&&e<15?c():0);l(t*Math.sin(i),u,t*Math.cos(i),c()-.5,1,c()-.5,7),e!==15&&(t&&n.push(o,s,o+88),n.push(o+88,s,s+88))}}let u=Math.round((r**2-o**2)*.22);for(let e=0;e<u;e++){let e=c()*a,i=Math.sqrt(o**2+(r**2-o**2)*c()),s=Math.min(o?i-o:r,r-i),u=Math.min(2.4+c()*5.4,s*.95);if(u<.6)continue;let d=Math.min(u*.47,.66+c()*1.48),f=i*Math.sin(e),p=i*Math.cos(e),m=-3.2+c()*2.2,h=8+c()*.44,g=c()*a,_=Math.cos(g),v=Math.sin(g),y=(c()-.5)*d,b=t.length/7;for(let e of[-1,0,1]){let t=e?u*.77:u;for(let n of[-1,1]){let r=e?e*d:y;l(f+_*t*n-v*r,m+(e?-.56:.48)+c()*.56,p+v*t*n+_*r,-e*v,1,e*_,h)}}for(let e of[b,b+2])n.push(e,e+2,e+1,e+1,e+2,e+3)}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function s(e,t){let n=e.map(({start:e,end:n})=>(n-e)*(t-3)/100),r=(e,t)=>Math.max(.001,Math.min(t,e*.24)),i=(e,t)=>4/Math.max(.001,Math.min(4,e,t));return[r(n[0],1.5),r(n.at(-1),1.7),i(n[0],n[1]),n.length===3?i(n[1],n[2]):1]}function c(e,t,n){let r=e[n];if(!r)return[0,0,0,0];let i=(t-3)/100,a=(r.end-r.start)*i;if(a>=3)return[0,0,0,0];let o=Number.parseInt(r.ink.slice(1),16),s=Math.min(1,(3-a)/2)/255,c=t-(r.start+r.end)*.5*i;return[(o>>16)*s,(o>>8&255)*s,(o&255)*s,c]}function l({slices:e,view:t,mode:n}){let r=document.createElement(`canvas`);r.width=r.height=n===`layers`?1:384;let i=r.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Bowl surface unavailable`);let a=[`#f00`,`#0f0`,`#00f`];if(n===`layers`)i.fillStyle=a[e.length-1],i.fillRect(0,0,r.width,r.height);else{let o=r.width/2,s=o/t.r;n===`compote`&&i.setTransform(s,0,0,s/t.tilt,o,o-t.cy*s/t.tilt),i.globalCompositeOperation=`lighter`;for(let[t,r]of e.entries())i.fillStyle=a[t],n===`sectors`?(i.beginPath(),i.moveTo(o,o),i.arc(o,o,o*1.5,r.begin-Math.PI/2,r.end-Math.PI/2),i.closePath(),i.fill()):i.fill(new Path2D(r.d))}return r}var u=`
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
}`,d=`
precision highp float;
varying vec3 point, normal;
varying float surface;
uniform sampler2D uMap;
uniform vec4 uDose, uEdges, uGuide;
uniform vec4 uTurn;
${n}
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
    vec3 shares=texture2D(uMap,.5+point.xz/(2.*(uModel.y+${i}))).rgb;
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
}`;function f(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function p(n){let a=n.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!a)return null;let p=a.createProgram(),m=a.createBuffer(),h=a.createBuffer(),g=a.createTexture(),_=()=>{a.isContextLost()||(a.deleteTexture(g),a.deleteBuffer(m),a.deleteBuffer(h),a.deleteProgram(p),a.getExtension(`WEBGL_lose_context`)?.loseContext())};try{for(let[e,t]of[[a.VERTEX_SHADER,u],[a.FRAGMENT_SHADER,d]]){let n=f(a,e,t);a.attachShader(p,n),a.deleteShader(n)}if(a.linkProgram(p),!a.getProgramParameter(p,a.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw _(),e}a.useProgram(p),a.enable(a.DEPTH_TEST),a.bindBuffer(a.ARRAY_BUFFER,m),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,h),a.bindTexture(a.TEXTURE_2D,g),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4));let v=r(a,p),y=Object.fromEntries([`Size`,`Middle`,`Turn`,`Dose`,`Edges`,`Guide`,`Crop`].map(e=>[e,a.getUniformLocation(p,`u`+e)])),b,x,S,C,w,T,E;function D(n,r,u,d,f=-1,m){if(a.isContextLost())return!1;let{shape:h,width:g,height:_}=n,D=d?.slices.length?d:null;if(x!==h||S!==n.model||T!==!!D){if(x=h,S=n.model,T=!!D,b=e(h,S),D){let e=o(b.dimensions),t=b.vertices.length/b.stride;if(t+e.vertices.length/b.stride>65535)throw Error(`Bowl surface too large`);let n=new Float32Array(b.vertices.length+e.vertices.length),r=new Uint16Array(b.indices.length+e.indices.length);n.set(b.vertices),n.set(e.vertices,b.vertices.length),r.set(b.indices),r.set(e.indices.map(e=>e+t),b.indices.length),a.bufferData(a.ARRAY_BUFFER,n,a.STATIC_DRAW),a.bufferData(a.ELEMENT_ARRAY_BUFFER,r,a.STATIC_DRAW),E=r.length}else a.bufferData(a.ARRAY_BUFFER,b.vertices,a.STATIC_DRAW),a.bufferData(a.ELEMENT_ARRAY_BUFFER,b.indices,a.STATIC_DRAW),E=b.indices.length;for(let[e,t,n]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let r=a.getAttribLocation(p,e);a.enableVertexAttribArray(r),a.vertexAttribPointer(r,t,a.FLOAT,!1,b.stride*4,n*4)}}let{centreY:O}=t(b.profile,n,u),k=b.dimensions;if(D&&C!==D&&(D.mode===`layers`&&a.uniform4fv(y.Edges,s(D.slices,k.depth)),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,l(D))),D?.mode===`layers`){(D!==C||f!==w)&&a.uniform4fv(y.Guide,c(D.slices,k.depth,f));let e=D.slices.length===3?D.slices[1].end/100:2;a.uniform4f(y.Dose,k.depth,D.slices[0].end/100,e,f+1)}else a.uniform4f(y.Dose,0,0,0,f+1);if(C=D,w=f,v(n,k),a.uniform2f(y.Size,g,_),a.uniform1f(y.Middle,O),m){let{scale:e,x:t,y:n}=m.project(r,u,O,k,i);a.uniform3f(y.Crop,e,t*2,-n*2)}else a.uniform3f(y.Crop,1,0,0);return a.uniform4f(y.Turn,Math.cos(r),Math.sin(r),Math.cos(u),Math.sin(u)),a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),a.drawElements(a.TRIANGLES,E,a.UNSIGNED_SHORT,0),!0}return{paint:D,release:_,lost:()=>a.isContextLost()}}export{p as previewRenderer};