/* Three.js GLSL fire wall for hellish stages + ultra Kai aura. Lazy-loaded. */
window.startFire=function(wrap,pal,intensity=1,cyclePal=null){
 const el=document.createElement('div');
 el.style.cssText='position:absolute;inset:0;z-index:0';
 wrap.prepend(el);
 let dead=false,renderer=null;
 import('https://unpkg.com/three@0.160.0/build/three.module.js').then(THREE=>{
  if(dead)return;
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));
  el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  scene.fog=new THREE.FogExp2(0x0a0408,.05);
  const cam=new THREE.PerspectiveCamera(58,1,.1,100);
  cam.position.set(0,1.6,7.2);cam.lookAt(0,1.1,0);
  const FRAG=`precision highp float;uniform float uTime;uniform vec3 uA;uniform vec3 uB;uniform vec3 uC;uniform float uI;varying vec2 vUv;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
  void main(){vec2 uv=vUv;float rise=uTime*.55;
   float turb=fbm(vec2(uv.x*3.2,uv.y*2.2-rise));
   float turb2=fbm(vec2(uv.x*7.-uTime*.2,uv.y*5.-rise*1.7));
   float shape=1.-uv.y;
   float flame=shape+(turb-.5)*.85+(turb2-.5)*.35;
   flame=smoothstep(.18,1.05,flame*uI);
   float core=smoothstep(.55,1.15,flame+shape*.35);
   vec3 col=mix(uA,uB,flame);col=mix(col,uC,core*core);
   float alpha=flame*(.35+.65*shape);
   gl_FragColor=vec4(col*alpha*(1.2+uI*1.4),alpha*min(1.,uI+.25));}`;
  const VERT=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
  const uni={uTime:{value:0},uA:{value:new THREE.Color(pal[0])},uB:{value:new THREE.Color(pal[1])},uC:{value:new THREE.Color(pal[2])},uI:{value:intensity}};
  [[0,-.4,0,11,4.6],[0,-.7,-2.2,14,5.6],[0,-1,-4.5,18,7]].forEach(L=>{
   const mat=new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
   const m=new THREE.Mesh(new THREE.PlaneGeometry(L[3],L[4]),mat);
   m.position.set(L[0],L[1]+L[4]/2-1.6,L[2]);scene.add(m)});
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(16,7),
   new THREE.MeshBasicMaterial({color:pal[0],transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false}));
  glow.rotation.x=-Math.PI/2;glow.position.y=-1.62;scene.add(glow);
  const N=Math.round(140+intensity*380),pos=new Float32Array(N*3),seed=new Float32Array(N);
  for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*11;pos[i*3+1]=Math.random()*5-1.6;pos[i*3+2]=(Math.random()-.5)*5;seed[i]=Math.random()*10}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:pal[1],size:.055,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false})));
  function resize(){const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;
   renderer.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
  resize();addEventListener('resize',resize);
  const clock=new THREE.Clock();
  (function loop(){if(dead||!document.body.contains(wrap))return;requestAnimationFrame(loop);
   const t=clock.getElapsedTime();uni.uTime.value=t;
   if(cyclePal){const k=(Math.sin(t*.07)+1)/2;
    uni.uA.value.setHex(pal[0]).lerp(new THREE.Color(cyclePal[0]),k);
    uni.uB.value.setHex(pal[1]).lerp(new THREE.Color(cyclePal[1]),k);
    uni.uC.value.setHex(pal[2]).lerp(new THREE.Color(cyclePal[2]),k)}
   const a=geo.attributes.position.array;
   for(let i=0;i<N;i++){a[i*3+1]+=.012+seed[i]*.0016;a[i*3]+=Math.sin(t*2+seed[i])*.004;
    if(a[i*3+1]>3.6)a[i*3+1]=-1.6}
   geo.attributes.position.needsUpdate=true;
   cam.position.x=Math.sin(t*.22)*.55;cam.lookAt(0,1.1,0);
   renderer.render(scene,cam)})();
 }).catch(()=>{});
 return ()=>{dead=true;if(renderer)renderer.dispose();el.remove()};
};

/* village foreground fire strip above bottom nav, red <-> teal slow cycle */
(function(){
 let stop=null,strip=null;
 function check(){
  const nav=document.querySelector('nav');
  const onVillage=document.querySelector('.scene')&&!document.getElementById('fsbattle');
  if(onVillage&&!strip){
   strip=document.createElement('div');
   const navH=nav?nav.offsetHeight:84;
   strip.style.cssText=`position:fixed;left:0;right:0;bottom:${navH-36}px;height:360px;z-index:5;pointer-events:none;opacity:.92`;
   document.body.append(strip);
   stop=startFire(strip,[0xff3d00,0xff9100,0xfff3b0],1.05,[0x00695c,0x26c6da,0xe0f7fa]);
  }else if(!onVillage&&strip){
   if(stop)stop();strip.remove();strip=null;stop=null;
  }
 }
 setInterval(check,700);check();
})();
