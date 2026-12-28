import{bowlMesh as e,cameraFrame as t,ceramicShader as n,ceramicUniforms as r}from"./bowlMaterial-BorZutK7.js";var i=.15,a=Math.PI*2;function o(e){let t=[],n=[],r=e.well+i,o=e.chimney?e.chimney-1:0,s=813039,c=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function l(e,n,r,i,a,o,s){let c=Math.hypot(i,a,o);t.push(e,n,r,i/c,a/c,o/c,s)}for(let e=0;e<=15;e++){let t=o+(r-o)*e/15;for(let r=0;r<88;r++){let i=a*r/88,o=e*88+r,s=e*88+(r+1)%88,u=-4.1+(e&&e<15?c():0);l(t*Math.sin(i),u,t*Math.cos(i),c()-.5,1,c()-.5,7),e!==15&&(t&&n.push(o,s,o+88),n.push(o+88,s,s+88))}}let u=Math.round((r**2-o**2)*.22);for(let e=0;e<u;e++){let e=c()*a,i=Math.sqrt(o**2+(r**2-o**2)*c()),s=Math.min(o?i-o:r,r-i),u=Math.min(2.4+c()*5.4,s*.95);if(u<.6)continue;let d=Math.min(u*.47,.66+c()*1.48),f=i*Math.sin(e),p=i*Math.cos(e),m=-3.2+c()*2.2,h=8+c()*.44,g=c()*a,_=Math.cos(g),v=Math.sin(g),y=(c()-.5)*d,b=t.length/7;for(let e of[-1,0,1]){let t=e?u*.77:u;for(let n of[-1,1]){let r=e?e*d:y;l(f+_*t*n-v*r,m+(e?-.56:.48)+c()*.56,p+v*t*n+_*r,-e*v,1,e*_,h)}}for(let e of[b,b+2])n.push(e,e+2,e+1,e+1,e+2,e+3)}return{vertices:new Float32Array(t),indices:new Uint16Array(n)}}function s({slices:e,view:t,mode:n}){let r=document.createElement(`canvas`);r.width=r.height=384;let i=r.getContext(`2d`,{alpha:!1});if(!i)throw Error(`Bowl surface unavailable`);let a=[`#f00`,`#0f0`,`#00f`];if(n===`layers`)i.fillStyle=a[e.length-1],i.fillRect(0,0,r.width,r.height);else{let o=r.width/2,s=o/t.r;n===`compote`&&i.setTransform(s,0,0,s/t.tilt,o,o-t.cy*s/t.tilt),i.globalCompositeOperation=`lighter`;for(let[t,r]of e.entries())i.fillStyle=a[t],n===`sectors`?(i.beginPath(),i.moveTo(o,o),i.arc(o,o,o*1.5,r.begin-Math.PI/2,r.end-Math.PI/2),i.closePath(),i.fill()):i.fill(new Path2D(r.d))}return r}var c=`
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
}`,l=`
precision highp float;
varying vec3 point, normal;
varying float surface;
uniform sampler2D uMap;
uniform vec4 uDose;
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
    float window=smoothstep(.39,.46,front)*smoothstep(3.,4.7,h)*(1.-smoothstep(uDose.x-1.5,uDose.x,h));
    float f=clamp((uDose.x-h)/(uDose.x-3.),0.,1.);
    vec3 shares=f<uDose.y ? vec3(1.,0.,0.) : f<uDose.z ? vec3(0.,1.,0.) : vec3(0.,0.,1.);
    float line=min(abs(f-uDose.y),abs(f-uDose.z))*(uDose.x-3.);
    vec2 uv=vec2(53.*a+uModel.w,h);
    float mottling=noise(uv*vec2(.19,.29))-.5;
    vec3 cut=ingredient(shares,uv,N,.38,.06+.52*mottling);
    cut*=.59+.41*smoothstep(.36,.79,front);
    cut=mix(cut,vec3(.18,.09,.07),.84*(1.-smoothstep(.08,.75,line)));
    cut+=vec3(.92,.9,.77)*.28*soft(line-.86,.32);
    rgb=mix(rgb,cut,window*.97);
  }
  gl_FragColor=vec4(rgb,1.);
}`;function u(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))return r;throw e.deleteShader(r),Error(`Bowl shader unavailable`)}function d(n){let i=n.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`low-power`});if(!i)return null;let a=i.createProgram(),d=i.createBuffer(),f=i.createBuffer(),p=i.createTexture(),m=()=>{i.isContextLost()||(i.deleteTexture(p),i.deleteBuffer(d),i.deleteBuffer(f),i.deleteProgram(a),i.getExtension(`WEBGL_lose_context`)?.loseContext())};try{for(let[e,t]of[[i.VERTEX_SHADER,c],[i.FRAGMENT_SHADER,l]]){let n=u(i,e,t);i.attachShader(a,n),i.deleteShader(n)}if(i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS))throw Error(`Bowl viewer unavailable`)}catch(e){throw m(),e}i.useProgram(a),i.enable(i.DEPTH_TEST),i.bindBuffer(i.ARRAY_BUFFER,d),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,f),i.bindTexture(i.TEXTURE_2D,p),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(4));let h=r(i,a),g=Object.fromEntries([`Size`,`Middle`,`Turn`,`Dose`].map(e=>[e,i.getUniformLocation(a,`u`+e)])),_,v,y,b,x,S;function C(n,r,c,l,u=-1){if(i.isContextLost())return!1;let{shape:d,width:f,height:p}=n,m=l?.slices.length?l:null;if(v!==d||y!==n.model||x!==!!m){if(v=d,y=n.model,x=!!m,_=e(d,y),m){let e=o(_.dimensions),t=_.vertices.length/_.stride;if(t+e.vertices.length/_.stride>65535)throw Error(`Bowl surface too large`);let n=new Float32Array(_.vertices.length+e.vertices.length),r=new Uint16Array(_.indices.length+e.indices.length);n.set(_.vertices),n.set(e.vertices,_.vertices.length),r.set(_.indices),r.set(e.indices.map(e=>e+t),_.indices.length),i.bufferData(i.ARRAY_BUFFER,n,i.STATIC_DRAW),i.bufferData(i.ELEMENT_ARRAY_BUFFER,r,i.STATIC_DRAW),S=r.length}else i.bufferData(i.ARRAY_BUFFER,_.vertices,i.STATIC_DRAW),i.bufferData(i.ELEMENT_ARRAY_BUFFER,_.indices,i.STATIC_DRAW),S=_.indices.length;for(let[e,t,n]of[[`aPoint`,3,0],[`aNormal`,3,3],[`aSurface`,1,6]]){let r=i.getAttribLocation(a,e);i.enableVertexAttribArray(r),i.vertexAttribPointer(r,t,i.FLOAT,!1,_.stride*4,n*4)}}let{centreY:C}=t(_.profile,n,c),w=_.dimensions;return m&&b!==m&&i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,s(m)),b=m,m?.mode===`layers`?i.uniform4f(g.Dose,w.depth,m.slices[0].end/100,m.slices[1].end/100,u+1):i.uniform4f(g.Dose,0,0,0,u+1),h(n,w),i.uniform2f(g.Size,f,p),i.uniform1f(g.Middle,C),i.uniform4f(g.Turn,Math.cos(r),Math.sin(r),Math.cos(c),Math.sin(c)),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.drawElements(i.TRIANGLES,S,i.UNSIGNED_SHORT,0),!0}return{paint:C,release:m,lost:()=>i.isContextLost()}}export{d as previewRenderer};