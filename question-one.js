/* Scoped replacement for Challenge 1 with Training Officer Sarah, Energetic Female Voiceover, and Starting Onboard Mission Intro.
   Vanilla JS; works offline and online. */
(() => {
  'use strict';

  const TIERS = [
    { label:'Under 100 m', length:80, count:8, speech:'Cargo ships under 100 metres in length must carry at least 8 lifebuoys!' },
    { label:'100 to <150 m', length:125, count:10, speech:'From 100 metres to less than 150 metres, the statutory minimum increases to 10 lifebuoys!' },
    { label:'150 to <200 m', length:175, count:12, speech:'From 150 metres to less than 200 metres, at least 12 lifebuoys are required by law!' },
    { label:'200 m and over', length:250, count:14, speech:'At 200 metres and over, the minimum is 14 lifebuoys! This is the exact category for our 250 metre oil tanker!' }
  ];

  const INTRO_SPEECH = 'Welcome aboard, Officer. I’m Training Officer Sarah, your onboard safety guide. Imagine a fire breaking out in one of the accommodation cabins while your ship is at sea. Fire doors restrict the spread of fire and smoke, protect escape routes and give the crew valuable time to respond. But a fire door can only protect the ship if it is of the correct type, properly maintained and kept in working condition. Today, you are the ship’s fire safety inspection officer. Complete five missions, identify defects and achieve a minimum score of 80 percent to pass. Select Start Mission One when you’re ready.';

  const QUESTION_SPEECH = 'Welcome to Challenge One! You are inspecting our ship’s lifesaving equipment! Our vessel, M.T. Training, is an oil tanker of 100,000 tonnes deadweight and an overall length of 250 metres! How many lifebuoys must this ship carry by law? Select your answer and let’s check!';

  const ring = (size=40) => `<svg width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="6" width="24" height="38" rx="2" fill="none" stroke="#7a3418" stroke-width="3"/><rect x="15" y="9" width="18" height="35" rx="1" fill="#efe6d4"/><rect x="20" y="13" width="8" height="10" rx="1" fill="#2c4a5e"/><circle cx="30" cy="28" r="1.6" fill="#5c6670"/><path d="M38 44c-7-2-9-9-5-14 1 3 3 4 3 2 1-5 4-7 5-11 4 7 6 13 2 19-1 3-3 4-5 4z" fill="#f26a1c"/></svg>`;
  const anchor = `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#125583"/><circle cx="20" cy="11" r="3" stroke="#fff" stroke-width="1.7"/><path d="M20 14v16M12 19h16M9 23c1 10 21 10 22 0M9 23l-1 5m1-5 5 2m17-2 1 5m-1-5-5 2" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  const soundWaveSvg = `<span class="q1-voice-wave"><span class="q1-bar"></span><span class="q1-bar"></span><span class="q1-bar"></span><span class="q1-bar"></span></span>`;
  const escapeHTML = str => String(str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function equipmentIcon(kind) {
    const accessory = kind==='mob'
      ? '<path d="M55 49Q78 74 97 58" fill="none" stroke="#817951" stroke-width="1.5"/><path d="M105 48V12h-17v14" fill="none" stroke="#9da9a1" stroke-width="4"/><rect x="85" y="27" width="24" height="31" rx="4" fill="#eac846" stroke="#b39436"/><ellipse cx="97" cy="28" rx="12" ry="4" fill="#f6dd76"/><rect x="91" y="12" width="11" height="15" rx="2" fill="#edce4c"/><rect x="94" y="8" width="6" height="6" rx="1" fill="#3c5654"/><circle cx="88" cy="25" r="3.5" fill="#fffbea" stroke="#c5b567"/><circle cx="105" cy="26" r="3.5" fill="#fffbea" stroke="#c5b567"/><path d="M91 59h12v9H91z" fill="#e7c43e"/><path d="M89 38h16m-16 5h16m-16 5h10" stroke="#b2993c" stroke-width="1"/>'
      : kind==='line'
      ? '<path d="M55 48Q64 71 82 59" fill="none" stroke="#779287" stroke-width="2"/><g transform="translate(91 48)" fill="none" stroke="#92a595" stroke-width="3"><ellipse rx="17" ry="12"/><ellipse rx="12" ry="8"/><ellipse rx="7" ry="4"/></g>'
      : kind==='light'
      ? '<path d="M55 48q27 20 32-7" fill="none" stroke="#7b8b76" stroke-width="1.5"/><rect x="81" y="22" width="12" height="31" rx="3" fill="#e07539" stroke="#b6552b"/><rect x="83" y="12" width="8" height="12" rx="3" fill="#fff9d6" stroke="#c5b88d"/><path d="M79 31h16m-16 13h16" stroke="#eceddc" stroke-width="2"/>' : '';
    return `<svg class="q1-equipment" viewBox="0 0 120 80" aria-label="${kind==='mob'?'Lifebuoy connected to one combined light-and-smoke device':kind==='line'?'Lifebuoy with a separate coiled buoyant lifeline':kind==='light'?'Lifebuoy with a self-igniting light':'Plain lifebuoy'}" role="img"><circle cx="34" cy="40" r="29" fill="none" stroke="#a6ada0" stroke-width="2"/><circle cx="34" cy="40" r="22" fill="none" stroke="#e57a43" stroke-width="13"/><path d="M34 11v13M34 56v13M5 40h13M50 40h13" stroke="#fff7df" stroke-width="7"/>${accessory}</svg>`;
  }

  function stations(count) {
    const list = [
      {x:272,y:166,type:'mob',name:'Port bridge wing'},
      {x:272,y:334,type:'mob',name:'Starboard bridge wing'},
      {x:395,y:183,type:'line',name:'Port buoyant lifeline'},
      {x:395,y:317,type:'line',name:'Starboard buoyant lifeline'},
      {x:148,y:250,type:'plain',stern:true,name:'Stern lifebuoy'},
      {x:329,y:250,type:'plain',name:'Additional accessible deck lifebuoy'}
    ];
    const pairs=(count-6)/2;
    const litPairs=Math.ceil(count/4)-1;
    for(let i=0;i<pairs;i++) {
      const x = pairs===1 ? 635 : 480+i*(325/(pairs-1));
      ['Port','Starboard'].forEach((side,k)=>list.push({x,y:k?317:183,type:i<litPairs?'light':'plain',name:`${side} ${i<litPairs?'light-equipped':'plain'} lifebuoy ${i+1}`}));
    }
    return list;
  }

  function shipSVG({count=14, markers=false, filter='all', length=250, animate=true, showAttachments=true}={}) {
    const shipScale = .72 + Math.max(0, Math.min(1, (length-80)/170))*.28;
    const shipX = x => 500+(x-500)*shipScale;
    const stationList=markers?stations(count):[];
    const palette={mob:'#bd722a',line:'#387a97',light:'#af8b31',plain:'#de7241'};
    const markerMarkup=stationList.map((s,i)=>{
      const active=filter==='all'||(filter==='stern'?s.stern:filter==='light'?['light','mob'].includes(s.type):s.type===filter);
      const color=palette[s.type];
      let attachment='';
      if(s.type==='mob') attachment=`<path d="M8 2h12" stroke="#806332" stroke-width="2"/><g transform="translate(20,-10)"><path d="M-3-5h8v4H-3z" fill="#697d74"/><rect x="-5" y="-1" width="12" height="19" rx="3" fill="#edc342" stroke="#a88627"/><circle cx="-1" cy="1" r="2" fill="#fff9d6"/><path d="M0 19v4h4" fill="none" stroke="#7c7049" stroke-width="2"/></g>`;
      if(s.type==='line') attachment=`<path d="M9 4q12 7 15 0c8-11-17-13-17-2s22 12 22 0-25-15-25-1" fill="none" stroke="#477990" stroke-width="2.5"/>`;
      if(s.type==='light') attachment=`<path d="M9 5q12 8 13-3" fill="none" stroke="#627d70" stroke-width="1.5"/><rect x="18" y="-7" width="7" height="16" rx="2" fill="#e6793a"/><rect x="19" y="-12" width="5" height="6" rx="1" fill="#fff9cf" stroke="#b0a368"/>`;
      return `<g class="q1-station ${active?'active':'dim'}" data-kind="${s.type}" data-stern="${!!s.stern}" aria-label="${s.name}" transform="translate(${shipX(s.x)} ${s.y})"><title>${s.name}${s.type==='mob'?' — combined light and smoke unit':''}</title><g class="q1-marker" style="--delay:${animate?i*.045:0}s;${animate&&active?'':'animation:none'}"><circle class="q1-halo" r="22" fill="${color}" opacity=".18"/><circle r="14" fill="#f9f4e8" stroke="#a45332" stroke-width="1"/><circle r="10" fill="none" stroke="#e77139" stroke-width="7"/><path d="M0-14v7M0 7v7M-14 0h7M7 0h7" stroke="#fff8e8" stroke-width="4"/>${showAttachments?attachment:''}</g></g>`;
    }).join('');
    const callouts={mob:['Bridge wings','2 with combined light + smoke',272,132],line:['One on each side','2 buoyant lifelines',395,145],light:['Lights on both sides','MOB lights are included',641,143],stern:['At least one aft','Included in the total',146,203]};
    const c=callouts[filter];
    const callout=c?`<g><path d="M${shipX(c[2])} ${c[3]}V98H500" fill="none" stroke="#3278aa" stroke-width="1.3" stroke-dasharray="4 4"/><rect x="360" y="44" width="285" height="55" rx="9" fill="#ffffff" stroke="#c2ddee"/><text x="502" y="66" text-anchor="middle" fill="#123f62" font-size="14" font-weight="600">${c[0]}</text><text x="502" y="85" text-anchor="middle" fill="#476b86" font-size="11">${c[1]}</text></g>`:'';
    return `<svg viewBox="0 0 1000 440" role="img" aria-label="${markers?count+' lifebuoys on an illustrative tanker deck plan':'Top view of a 250 metre oil tanker; lifebuoy counts are hidden until the explanation'}" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="q1-hull" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#176497"/><stop offset="1" stop-color="#082e52"/></linearGradient><linearGradient id="q1-deck" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f1f9ff"/><stop offset="1" stop-color="#b9d9ef"/></linearGradient><pattern id="q1-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#67abd5" stroke-width=".5" opacity=".18"/></pattern><filter id="q1-shadow" x="-20%" y="-40%" width="150%" height="190%"><feDropShadow dx="0" dy="12" stdDeviation="8" flood-color="#0c426b" flood-opacity=".19"/></filter></defs>
      <rect x="10" y="15" width="980" height="400" rx="24" fill="url(#q1-grid)"/>
      <g fill="none" stroke="#7db9df" stroke-width="1" opacity=".6"><path d="M25 209q45-14 76-2M30 282q35 9 64-2M901 227q36-10 73-2M900 284q28 12 67 4M60 140q80-15 130-5M730 369q100 12 170-4"/></g>
      <g filter="url(#q1-shadow)" transform="translate(${500*(1-shipScale)} 0) scale(${shipScale} 1)"><path d="M155 154H750Q843 153 921 250Q843 347 750 346H155Q115 339 115 309V191Q115 161 155 154Z" fill="url(#q1-hull)"/>
      <path d="M157 167H748Q828 167 901 250Q828 333 748 333H157Q132 330 132 307V192Q132 170 157 167Z" fill="url(#q1-deck)" stroke="#77afd0" stroke-width="2"/>
      <path d="M159 175H743Q820 175 891 250Q820 325 743 325H159Q141 322 141 303V197Q141 178 159 175Z" fill="none" stroke="#ffffff" stroke-width="2"/>
      <g stroke="#3c86b7" stroke-width="1">${[430,523,616,709].map(x=>`<rect x="${x}" y="201" width="76" height="98" rx="6" fill="#73b3dc"/><path d="M${x+4} 232h68M${x+4} 268h68"/><circle cx="${x+38}" cy="222" r="10" fill="#d7efff"/><circle cx="${x+38}" cy="278" r="10" fill="#d7efff"/>`).join('')}</g>
      <path d="M359 249h450" stroke="#bc581e" stroke-width="13"/><path d="M359 246h450" stroke="#ff943e" stroke-width="6"/>
      <g fill="#71a9cc" stroke="#eaf6ff" stroke-width="2">${[411,505,599,691,792].map(x=>`<path d="M${x} 213v74"/>`).join('')}</g>
      <rect x="208" y="192" width="96" height="120" rx="7" fill="#7da9c4"/>
      <rect x="201" y="185" width="96" height="120" rx="7" fill="#ffffff" stroke="#b0d0e6" stroke-width="2"/>
      <rect x="253" y="160" width="29" height="180" rx="5" fill="#f6fbff" stroke="#79b3da" stroke-width="2"/>
      <rect x="259" y="187" width="16" height="125" rx="3" fill="#15527e"/>
      <path d="M260 199h14M260 219h14M260 239h14M260 259h14M260 279h14M260 300h14" stroke="#9dd5f3" stroke-width="2"/>
      <rect x="216" y="218" width="24" height="58" rx="6" fill="#ff842f"/><rect x="220" y="225" width="16" height="44" rx="4" fill="#153d59"/>
      <path d="M178 199v102M170 218h16M170 281h16M840 236v29M829 249h23" stroke="#4e87af" stroke-width="3"/>
      <circle cx="855" cy="250" r="7" fill="#e7f5ff" stroke="#6a9ebf"/>
      <text x="350" y="284" font-size="9" fill="#355f7c" letter-spacing="2" transform="rotate(-90 350 284)">M.T. TRAINING</text></g>
      <text x="${shipX(96)}" y="253" fill="#355f7c" font-size="10" text-anchor="end" letter-spacing="2">STERN</text><text x="${shipX(941)}" y="253" fill="#355f7c" font-size="10" letter-spacing="2">BOW</text>
      <text x="570" y="137" fill="#355f7c" font-size="10" text-anchor="middle" letter-spacing="3">PORT</text><text x="570" y="367" fill="#355f7c" font-size="10" text-anchor="middle" letter-spacing="3">STARBOARD</text>
      ${markerMarkup}${callout}
      <g stroke="#699cbe" stroke-width="1" fill="none"><path d="M${shipX(125)} 391H${shipX(918)}M${shipX(125)} 384v14M${shipX(918)} 384v14"/></g><rect x="452" y="382" width="140" height="22" rx="5" fill="#dceffc"/><text x="522" y="397" text-anchor="middle" font-size="12" fill="#285a7b">${length} m vessel</text>
    </svg>`;
  }

  /* Interactive WebGL2 Lifebuoy Model Viewer */
  class LifebuoyViewer {
    constructor(canvas,status) {
      this.canvas=canvas;this.status=status;this.yaw=-.28;this.pitch=.12;this.zoom=1;this.loaded=false;this.disposed=false;
      this.resources={buffers:[],textures:[],shaders:[]};this.events=new AbortController();
      this.gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
      if(!this.gl)throw new Error('Interactive 3D is unavailable in this browser.');
      this.listen();
    }
    async load(encoded=window.LIFEBUOY_GLB_DATA) {
      if(this.disposed)return;
      if(!encoded)throw new Error('The lifebuoy model data is missing.');
      const binary=atob(encoded),bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
      const view=new DataView(bytes.buffer);
      if(bytes.length<20||view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2||view.getUint32(8,true)!==bytes.length)throw new Error('The lifebuoy file is not a valid GLB model.');
      let gltf=null,bin=null;
      for(let offset=12;offset+8<=bytes.length;){
        const length=view.getUint32(offset,true),type=view.getUint32(offset+4,true);offset+=8;
        if(offset+length>bytes.length)throw new Error('The lifebuoy model is incomplete.');
        if(type===0x4e4f534a)gltf=JSON.parse(new TextDecoder().decode(bytes.subarray(offset,offset+length)));
        if(type===0x004e4942)bin=bytes.subarray(offset,offset+length);offset+=length;
      }
      if(!gltf||!bin)throw new Error('The model geometry is missing.');
      if(gltf.extensionsRequired?.length||gltf.meshes?.length!==1||gltf.meshes[0].primitives.length!==1)throw new Error('This model uses an unsupported geometry layout.');
      const primitive=gltf.meshes[0].primitives[0],gl=this.gl;
      if((primitive.mode??4)!==4)throw new Error('The model does not contain a triangle surface.');
      const shader=(type,source)=>{const s=gl.createShader(type);this.resources.shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error('The 3D display could not start.');return s;};
      this.program=gl.createProgram();
      gl.attachShader(this.program,shader(gl.VERTEX_SHADER,`#version 300 es
        in vec3 position;in vec3 normal;in vec2 uv;
        uniform vec2 angles;uniform float aspect;uniform float zoom;uniform vec3 center;uniform float modelScale;
        out vec3 vNormal;out vec2 vUv;out vec3 vPos;
        void main(){vec3 p=(position-center)*modelScale;float c=cos(angles.x),s=sin(angles.x),a=cos(angles.y),b=sin(angles.y);
        mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);mat3 rx=mat3(1.,0.,0.,0.,a,b,0.,-b,a);mat3 r=rx*ry;p=r*p;
        float d=2.3-p.z;float fit=min(1.0,aspect);gl_Position=vec4(p.x*3.15*zoom*fit/aspect,p.y*3.15*zoom*fit,(20.1*d-4.0)/19.9,d);vNormal=r*normal;vUv=uv;vPos=p;}`));
      gl.attachShader(this.program,shader(gl.FRAGMENT_SHADER,`#version 300 es
        precision highp float;in vec3 vNormal;in vec2 vUv;in vec3 vPos;uniform sampler2D tex;uniform vec4 baseFactor;out vec4 color;
        void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;vec4 base=texture(tex,vUv)*baseFactor;
        float key=max(dot(n,normalize(vec3(-.5,.8,1.5))),0.);float fill=max(dot(n,normalize(vec3(.8,.1,.7))),0.);
        float spec=pow(max(dot(reflect(-normalize(vec3(-.5,.8,1.5)),n),normalize(vec3(0.,0.,2.3)-vPos)),0.),42.);
        color=vec4(base.rgb*(.68+.32*key+.12*fill)+vec3(spec*.07),base.a);}`));
      gl.linkProgram(this.program);if(!gl.getProgramParameter(this.program,gl.LINK_STATUS))throw new Error('The 3D renderer could not start.');gl.useProgram(this.program);
      const upload=(index,target)=>{
        const a=gltf.accessors[index],b=gltf.bufferViews[a.bufferView];
        if(a.sparse||(b.buffer??0)!==0)throw new Error('The model buffer is unsupported.');
        const offset=b.byteOffset||0;if(offset+b.byteLength>bin.length)throw new Error('The model buffer is incomplete.');
        const buffer=gl.createBuffer();this.resources.buffers.push(buffer);gl.bindBuffer(target,buffer);gl.bufferData(target,bin.subarray(offset,offset+b.byteLength),gl.STATIC_DRAW);return {a,b};
      };
      for(const [key,name,size] of [['POSITION','position',3],['NORMAL','normal',3],['TEXCOORD_0','uv',2]]){
        if(primitive.attributes[key]===undefined)throw new Error('The model surface data is missing.');
        const {a,b}=upload(primitive.attributes[key],gl.ARRAY_BUFFER),loc=gl.getAttribLocation(this.program,name);
        gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,a.componentType,!!a.normalized,b.byteStride||0,a.byteOffset||0);
      }
      const {a}=upload(primitive.indices,gl.ELEMENT_ARRAY_BUFFER);this.index=a;
      const positions=gltf.accessors[primitive.attributes.POSITION];
      this.center=positions.min.map((v,i)=>(v+positions.max[i])/2);this.modelScale=1/Math.max(...positions.max.map((v,i)=>v-positions.min[i]));
      this.locations=Object.fromEntries(['angles','aspect','zoom','center','modelScale','baseFactor','tex'].map(name=>[name,gl.getUniformLocation(this.program,name)]));
      const material=gltf.materials[primitive.material]?.pbrMetallicRoughness;this.baseFactor=material?.baseColorFactor||[1,1,1,1];
      const imageInfo=gltf.images[gltf.textures[material.baseColorTexture.index].source],iv=gltf.bufferViews[imageInfo.bufferView];
      const imageOffset=iv.byteOffset||0,url=URL.createObjectURL(new Blob([bin.subarray(imageOffset,imageOffset+iv.byteLength)],{type:imageInfo.mimeType}));
      try {
        const img=new Image();img.src=url;await img.decode();if(this.disposed)return;
        const texture=gl.createTexture();this.resources.textures.push(texture);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      } finally {URL.revokeObjectURL(url);}
      if(this.disposed)return;
      gl.enable(gl.DEPTH_TEST);this.loaded=true;this.status.hidden=true;this.draw();
      this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(this.canvas);
    }
    listen() {
      let pointer=null;const on=(type,fn,options={})=>this.canvas.addEventListener(type,fn,{...options,signal:this.events.signal});
      on('pointerdown',e=>{pointer={id:e.pointerId,x:e.clientX,y:e.clientY};this.canvas.setPointerCapture(e.pointerId);});
      on('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;this.yaw+=(e.clientX-pointer.x)*.009;this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch+(e.clientY-pointer.y)*.007));pointer.x=e.clientX;pointer.y=e.clientY;this.draw();});
      const end=()=>{pointer=null;};on('pointerup',end);on('pointercancel',end);on('lostpointercapture',end);
      on('wheel',e=>{e.preventDefault();this.zoom=Math.max(.7,Math.min(1.5,this.zoom-e.deltaY*.001));this.draw();},{passive:false});
      on('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')this.yaw-=.15;if(e.key==='ArrowRight')this.yaw+=.15;if(e.key==='ArrowUp')this.pitch-=.1;if(e.key==='ArrowDown')this.pitch+=.1;if(e.key==='+'||e.key==='=')this.zoom=Math.min(1.5,this.zoom+.1);if(e.key==='-')this.zoom=Math.max(.7,this.zoom-.1);if(e.key==='Home')this.reset();this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch));this.draw();}});
      on('webglcontextlost',e=>{e.preventDefault();if(this.disposed)return;this.loaded=false;this.status.hidden=false;this.status.textContent='3D display interrupted. Use Retry model or reload the page.';});
    }
    reset(){this.yaw=-.28;this.pitch=.12;this.zoom=1;this.draw();}
    draw(){
      if(!this.loaded||this.disposed)return;const gl=this.gl,r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;
      const d=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(r.width*d);this.canvas.height=Math.round(r.height*d);
      gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(this.program);
      gl.uniform2f(this.locations.angles,this.yaw,this.pitch);gl.uniform1f(this.locations.aspect,r.width/r.height);gl.uniform1f(this.locations.zoom,this.zoom);
      gl.uniform3fv(this.locations.center,this.center);gl.uniform1f(this.locations.modelScale,this.modelScale);gl.uniform4fv(this.locations.baseFactor,this.baseFactor);gl.uniform1i(this.locations.tex,0);
      gl.drawElements(gl.TRIANGLES,this.index.count,this.index.componentType,this.index.byteOffset||0);
    }
    dispose(){
      if(this.disposed)return;this.disposed=true;this.loaded=false;this.events.abort();this.observer?.disconnect();
      const gl=this.gl;if(!gl)return;
      this.resources.buffers.forEach(x=>gl.deleteBuffer(x));this.resources.textures.forEach(x=>gl.deleteTexture(x));this.resources.shaders.forEach(x=>gl.deleteShader(x));if(this.program)gl.deleteProgram(this.program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  }
  window.LifebuoyViewer=LifebuoyViewer;


  /* High-Energy, Confident Female Voice Narrator Engine */
  class FemaleVoiceNarrator {
    constructor(onStateChange) {
      this.synth = (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis : null;
      this.onStateChange = onStateChange;
      this.enabled = true;
      this.speaking = false;
      this.token = 0;
      this.voices = [];
      this.selectedVoice = null;

      // Energetic voice parameters: brisk cadence & bright, lively pitch
      this.rate = 1.0;  // Fast, alert, confident naval cadence
      this.pitch = 1.05; // Bright, energetic, enthusiastic female pitch

      if (this.synth) {
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }
    }

    loadVoices() {
      if (!this.synth) return;
      this.voices = this.synth.getVoices() || [];
      if (!this.voices.length) return;
      // Keep ONE voice for the whole session: phones re-announce their voice list several times,
      // and re-picking each time made Sarah switch voices mid-game.
      if (this.selectedVoice && this.voices.some(v => v.name === this.selectedVoice.name && v.lang === this.selectedVoice.lang)) return;
      let saved = null;
      try { saved = localStorage.getItem('lm_sarah_voice'); } catch (e) {}
      this.selectedVoice = (saved && this.voices.find(v => (v.voiceURI || v.name) === saved)) || this.pickBestFemaleVoice();
      try { if (this.selectedVoice) localStorage.setItem('lm_sarah_voice', this.selectedVoice.voiceURI || this.selectedVoice.name); } catch (e) {}
    }

    pickBestFemaleVoice() {
      if (!this.voices || !this.voices.length) return null;

      // Priority list for lively, expressive English female voices
      const naturalFemales = [
        'Jenny Online (Natural)', 'Aria Online (Natural)', 'Sonia Online (Natural)',
        'Libby Online (Natural)', 'Neerja Online (Natural)', 'Google UK English Female',
        'Google US English', 'Microsoft Hazel Desktop', 'Microsoft Zira Desktop',
        'Hazel', 'Zira', 'Samantha', 'Victoria', 'Karen', 'Susan'
      ];
      for (const name of naturalFemales) {
        const found = this.voices.find(v => v.name.includes(name) || (v.name.toLowerCase().includes(name.toLowerCase()) && v.lang.startsWith('en')));
        if (found) return found;
      }

      // Any voice with 'female' in description/name
      const anyFemale = this.voices.find(v => v.lang.startsWith('en') && /female|woman|girl|hazel|zira|jenny|aria|susan|karen|samantha|victoria|sonia|libby|fiona|moira/i.test(v.name));
      if (anyFemale) return anyFemale;

      // Phones (Android / iOS) name voices by language, e.g. "English (India)" — use the best English voice.
      const en = this.voices.filter(v => /^en/i.test(v.lang || ''));
      const byLang = l => en.find(v => (v.lang || '').replace('_', '-').toLowerCase() === l);
      // Android voice IDs carry a code for the speaker; these are female Google voices.
      const femaleId = en.find(v => /-x-(sfg|tpc|tpf|iob|iog|cxx|gba|oda|ahp|sfb)/i.test(v.voiceURI || v.name));
      return femaleId || byLang('en-us') || byLang('en-in') || byLang('en-gb') || en.find(v => v.default) || en.find(v => v.localService) || en[0] || this.voices.find(v => v.default) || this.voices[0] || null;
    }

    /* Recorded voice (assets/voice/*.mp3) for every known line; device voice only as a fallback. */
    clipFor(text) {
      const map = window.SARAH_VOICE; if (!map || !text) return null;
      const id = map[String(text).replace(/\u2011/g, '-').replace(/\s+/g, ' ').trim()];
      return id ? 'assets/voice/' + id + '.mp3' : null;
    }

    audioEl() {
      if (!this.audio) { this.audio = new Audio(); this.audio.preload = 'auto'; this.audio.setAttribute('playsinline', ''); }
      return this.audio;
    }

    speak(text) {
      if (!this.enabled || !text) return;
      const clip = this.clipFor(text);
      if (clip) { this.playClip(clip, text); return; }
      this.speakTTS(text);
    }

    playClip(src, text) {
      this.stop();
      const token = this.token, a = this.audioEl();
      const done = () => { if (token === this.token) { this.speaking = false; this.onStateChange(false); } };
      a.onended = done;
      a.onerror = () => { if (token === this.token) { this.speaking = false; this.speakTTS(text); } };
      a.src = src; a.muted = false;
      try { a.currentTime = 0; } catch (e) {}
      this.speaking = true;
      this.onStateChange(true, 'Training Officer Sarah');
      const p = a.play();
      if (p && p.catch) p.catch(() => { if (token === this.token) { this.speaking = false; this.speakTTS(text); } });
    }

    speakTTS(text) {
      if (!this.synth || !this.enabled || !text) return;

      const busy = this.synth.speaking || this.synth.pending;
      this.stop();
      const currentToken = this.token;

      if (!this.selectedVoice) {
        this.loadVoices();
      }
      if (!this.selectedVoice && !this.waitedForVoices) {
        // Voices not loaded yet (common on phones): wait up to 1.5 s so the first line uses Sarah's voice too.
        this.waitedForVoices = true;
        const t0 = Date.now();
        const retry = () => { if (currentToken !== this.token) return; this.loadVoices(); if (this.selectedVoice || Date.now() - t0 > 1500) { this.speak(text); } else setTimeout(retry, 150); };
        setTimeout(retry, 150);
        return;
      }

      // No named voice yet (some phones load voices late): still speak with the device's default voice.
      const u = new SpeechSynthesisUtterance(text);
      if (this.selectedVoice) {
        u.voice = this.selectedVoice;
        u.lang = this.selectedVoice.lang || 'en-US';
      } else {
        u.lang = 'en-US';
      }

      // Energetic vocal modulation: crisp pace and enthusiastic female timbre
      u.pitch = this.pitch;
      u.rate = this.rate;

      u.onstart = () => {
        if (currentToken === this.token) {
          this.speaking = true;
          this.onStateChange(true, this.selectedVoice?.name || 'Energetic Female Voice');
        }
      };

      u.onend = () => {
        if (currentToken === this.token) {
          this.speaking = false;
          this.onStateChange(false);
        }
      };

      u.onerror = () => {
        if (currentToken === this.token) {
          this.speaking = false;
          this.onStateChange(false);
        }
      };

      this.utterance = u; // keep a reference: some mobile browsers drop speech that is garbage-collected
      const go = () => { if (currentToken !== this.token) return; try { this.synth.resume(); } catch (e) {} this.synth.speak(u); };
      // Android Chrome can swallow speak() issued right after cancel(); give it a moment only when something was playing.
      if (busy) setTimeout(go, 120); else go();
    }

    /* Call inside a tap: unlocks speech on iPhone/iPad, where the first speak() must come from a user gesture. */
    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      if (this.synth) { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; this.synth.speak(u); } catch (e) {} }
      // Unlock the recorded-voice player too (iPhone/iPad allow audio only after a tap).
      try { const first = window.SARAH_VOICE && Object.values(window.SARAH_VOICE)[0]; if (first) { const a = this.audioEl(); a.src = 'assets/voice/' + first + '.mp3'; a.muted = true; const p = a.play(); if (p && p.then) p.then(() => { if (!this.speaking) { a.pause(); } a.muted = false; }, () => { a.muted = false; }); } } catch (e) {}
      this.loadVoices();
    }

    stop() {
      this.token++;
      this.speaking = false;
      if (this.audio) { try { this.audio.onended = null; this.audio.onerror = null; this.audio.pause(); } catch (e) {} }
      if (this.synth) {
        this.synth.cancel();
      }
      this.onStateChange(false);
    }
  }

  /* Question One Main Controller */
  class QuestionOne {
    constructor(game) {
      this.game = game;
      this.mode = 'intro'; // Always start with the Intro at the beginning!
      this.selected = null;
      this.submitted = false;
      this.correct = false;
      this.awarded = false;
      this.beat = 0;
      this.playing = false;
      this.muted = false;
      this.timer = null;

      // Initialize Female Voice Narrator
      this.narrator = new FemaleVoiceNarrator((active, voiceName) => {
        this.setSpeaking(active, voiceName);
      });

      this.root = document.createElement('section');
      this.root.id = 'q1-app';
      this.root.classList.add('q1-button-theme');
      this.root.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        button.classList.add('q1-click-feedback');
        setTimeout(() => button.classList.remove('q1-click-feedback'), 260);
      }, true);
      this.root.hidden = true;
      document.body.appendChild(this.root);

      this.root.innerHTML = `
        <header class="q1-top">
          <div class="q1-brand">${anchor}<span>Fire Door Mission</span></div>
          <div class="q1-progress" id="q1-progress-bar" aria-label="Mission Progress">
            <span class="active"></span><span></span><span></span><span></span><span></span>
            <b id="q1-progress-text">Mission Intro</b>
          </div>
          <div class="q1-top-actions">
            <button class="q1-quiet" id="q1-sound" aria-pressed="true">Voice on</button>
            <button class="q1-quiet" id="q1-menu">Mission Menu</button>
          </div>
        </header>
        <main class="q1-shell">
          <div class="q1-heading" id="q1-heading-block">
            <div>
              <div class="q1-eyebrow" id="q1-eyebrow">Onboard Fire Safety Briefing · SOLAS Chapter II-2</div>
              <h1 id="q1-title" tabindex="-1">Welcome Aboard, Officer!</h1>
              <p id="q1-subtitle">Fire Doors on Ships · Types, Operation, Performance &amp; Inspection</p>
              <div id="q1-lesson-tabs" class="q1-lesson-tabs" hidden>
                <span><i>1</i> Ship Length</span>
                <span><i>2</i> Placement</span>
                <span><i>3</i> Recap</span>
              </div>
            </div>
            <div class="q1-rule-tag" id="q1-rule-tag">SOLAS II-2 · Fire divisions</div>
          </div>
          <div id="q1-content"></div>
          <footer class="q1-footer">
            <button id="q1-footer-back">← Mission Intro</button>
            <span id="q1-footer-note">Your briefing with Training Officer Sarah</span>
          </footer>
        </main>
        <dialog class="q1-model-dialog" id="q1-model-dialog" aria-labelledby="q1-model-title">
          <div class="q1-model-head">
            <div>
              <div class="q1-eyebrow">Equipment Close-Up</div>
              <h2 id="q1-model-title">SOLAS Lifebuoy with Self-Igniting Light</h2>
            </div>
            <button id="q1-model-close" class="q1-quiet" aria-label="Close lifebuoy model">Close ×</button>
          </div>
          <div class="q1-model-stage">
            <div class="q1-model-shadow"></div>
            <canvas id="q1-model-canvas" tabindex="0" role="img" aria-label="Interactive lifebuoy model. Drag or arrow keys to rotate. Scroll to zoom."></canvas>
            <div id="q1-model-status" class="q1-model-status" role="status">Loading 3D Lifebuoy Model…</div>
          </div>
          <div class="q1-model-tools">
            <span class="q1-model-help">Self-igniting light attached to lifebuoy.<br>Drag / arrow keys to rotate · Scroll / + / − to zoom</span>
            <button id="q1-model-reset" class="q1-quiet">Reset View</button>
          </div>
        </dialog>
      `;

      this.$ = id => document.getElementById(id);

      this.$('q1-sound').onclick = () => {
        this.muted = !this.muted;
        this.narrator.enabled = !this.muted;
        this.updateSound();
        if (this.muted) {
          this.narrator.stop();
        } else {
          this.speak(this.sceneSpeech());
        }
      };

      this.$('q1-menu').onclick = () => this.exit('scene-title');

      this.$('q1-footer-back').onclick = () => {
        if (this.mode === 'lesson' && this.reviewing && !this.correct) return;
        if (this.mode === 'lesson') this.showQuestion(true);
        else if (this.mode === 'question') this.showIntro();
        else this.showQuestion();
      };

      this.$('q1-model-close').onclick = () => this.$('q1-model-dialog').close();
      this.$('q1-model-reset').onclick = () => this.viewer?.reset();
      this.$('q1-model-dialog').addEventListener('click', e => {
        if (e.target === this.$('q1-model-dialog')) {
          const r = e.target.getBoundingClientRect();
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
            e.target.close();
          }
        }
      });

      this.root.addEventListener('keydown', e => {
        if (this.$('q1-model-dialog').open) return;
        if (this.mode === 'question' && !this.submitted && ['a','b','c','d'].includes(e.key.toLowerCase())) {
          e.preventDefault();
          this.select(e.key.toUpperCase());
        }
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.pause();
      });

      window.addEventListener('keydown', e => {
        if (!this.root.hidden && e.key === 'Escape' && !this.$('q1-model-dialog').open) {
          e.stopImmediatePropagation();
        }
      }, true);
    }

    getSceneSrc() {
      return 'assets/img/sarah-bg-corridor.jpg';
    }

    /* Animated Training Officer Sarah: deck backdrop + stacked pose cut-outs.
       Falls back to the single scene image when the pose assets are missing. */
    sarahStage(pose, className, alt, id = '') {
      const data = window.Q1_SARAH;
      const idAttr = id ? ` id="${id}"` : '';
      if (!data || !data.poses || !data.poses[pose]) {
        return `<img${idAttr} class="${className}" src="${this.getSceneSrc()}" alt="${alt}"/>`;
      }
      // Measurements in the 1000px-high pose assets: width, shoe centres,
      // right sole elevation. Anchor the stance, not the outstretched hands.
      const stance = {
        greeting: [339, 48, 234, 20], explaining: [461, 76, 250, 18],
        pointing: [432, 32, 240, 28], thinking: [316, 69, 236, 18],
        thumbsup: [344, 49, 231, 20]
      };
      const layers = Object.keys(data.poses).map(key => {
        const [width, left, right, rise] = stance[key] || [400, 80, 250, 20];
        const style = `--pose-width:${width / 1000};--stance-center:${(left + right) / 2 / width * 100}%;--shoe-left:${left / width * 100}%;--shoe-right:${right / width * 100}%;--shoe-left-width:${76 / width * 100}%;--shoe-right-width:${122 / width * 100}%;--shoe-rise:${rise / 10}%`;
        return `<span class="q1-sarah-pose${key === pose ? ' is-on' : ''}" data-pose="${key}" style="${style}" aria-hidden="true"><img class="q1-sarah-cutout" src="${data.poses[key]}" alt="" draggable="false"/></span>`;
      }).join('');
      return `<div${idAttr} class="q1-sarah-stage ${className}" role="img" aria-label="${alt}" data-pose="${pose}">
        <img class="q1-sarah-bg" src="${data.bg}" alt="" draggable="false"/>
        <span class="q1-sarah-shadow" aria-hidden="true"></span>
        <div class="q1-sarah-rig">${layers}</div>
      </div>`;
    }

    setSarahPoses(rest, talk = rest, opening = talk) {
      this.sarahPoses = { rest, talk, opening };
    }

    setPose(pose) {
      if (!pose || !this.root) return;
      this.root.querySelectorAll('.q1-sarah-stage').forEach(stage => {
        if (!stage.querySelector(`.q1-sarah-pose[data-pose="${pose}"]`)) return;
        stage.dataset.pose = pose;
        stage.querySelectorAll('.q1-sarah-pose').forEach(img => img.classList.toggle('is-on', img.dataset.pose === pose));
      });
    }

    updateSarahPose(active) {
      const poses = this.sarahPoses;
      if (!poses) return;
      clearTimeout(this.poseTimer);
      if (!active) { this.setPose(poses.rest); return; }
      if (poses.opening !== poses.talk) {
        this.setPose(poses.opening);
        this.poseTimer = setTimeout(() => this.setPose(poses.talk), 1800);
      } else {
        this.setPose(poses.talk);
      }
    }

    getPoseSrc(pose) {
      if (window.Q1_OFFICER_POSES && window.Q1_OFFICER_POSES[pose]) {
        return window.Q1_OFFICER_POSES[pose];
      }
      return '';
    }

    getAvatarSrc(key) {
      if (window.Q1_OFFICER_AVATARS && window.Q1_OFFICER_AVATARS[key]) {
        return window.Q1_OFFICER_AVATARS[key];
      }
      return this.getPoseSrc('greeting');
    }

    updateSound() {
      this.narrator.enabled = !this.muted;
      this.game.voiceManager.enabled = !this.muted;
      this.$('q1-sound').textContent = this.muted ? 'Voice off' : 'Voice on';
      this.$('q1-sound').setAttribute('aria-pressed', String(!this.muted));
    }

    enter() {
      this.muted = !this.game.voiceManager.enabled;
      this.updateSound();
      document.body.classList.add('q1-active');
      this.root.hidden = false;
      this.root.classList.remove('lf-reviewing');
      this.game.voiceManager.stop();
      document.querySelectorAll('.scene-container.active').forEach(el => el.classList.remove('active'));
      this.game.currentScene = 'scene-question-one';
      this.game.currentChallengeIndex = 0;
      this.game.updateStepper(1);
    }

    exit(scene) {
      this.pause();
      this.root.hidden = true;
      document.body.classList.remove('q1-active');
      if (this.$('q1-model-dialog').open) this.$('q1-model-dialog').close();
      location.hash = 'mission';
      this.game.goToScene(scene);
    }

    setSpeaking(active, voiceName) {
      this.root.classList.toggle('q1-speaking', active);
      this.updateSarahPose(active);
      const dots = this.root.querySelectorAll('.q1-voice-dot');
      dots.forEach(d => d.classList.toggle('speaking', active));
      const waves = this.root.querySelectorAll('.q1-voice-wave');
      waves.forEach(w => w.classList.toggle('speaking', active));
      const stateEls = this.root.querySelectorAll('.q1-voice-state-text');
      stateEls.forEach(el => {
        el.textContent = this.muted ? 'Voice muted' : active ? 'Sarah is speaking…' : voiceName || 'Training Officer Sarah';
        el.title = voiceName || 'Female narration uses an installed browser voice';
      });
    }

    speak(text) {
      if (this.muted || !text) return;
      this.narrator.speak(text);
    }

    sceneSpeech() {
      if (this.mode === 'intro') return INTRO_SPEECH;
      if (this.mode === 'lesson') return this.currentSpeech();
      if (this.submitted) {
        return this.correct
          ? 'Fantastic job, Officer! That is 100% correct! At 200 metres and over, our 250 metre oil tanker requires at least 14 lifebuoys! Let’s explore the statutory carriage breakdown together!'
          : 'Not quite, Officer, but keep your chin up! Statutory carriage requirements depend strictly on ship length! Let’s review the regulations together, then give it another shot!';
      }
      return QUESTION_SPEECH;
    }

    /* ==========================================================================
       1. STARTING MISSION INTRO SCREEN (Before Starting First Question)
       ========================================================================== */
    showIntro() {
      this.setSarahPoses('greeting', 'explaining', 'greeting');
      this.pause();
      this.enter();
      this.mode = 'intro';
      this.root.classList.remove('q1-lesson-mode');
      this.root.classList.add('q1-intro-mode');

      this.$('q1-progress-text').textContent = 'Mission Intro';
      this.$('q1-eyebrow').textContent = 'Onboard Fire Safety Briefing · SOLAS Chapter II-2';
      this.$('q1-title').textContent = 'Welcome Aboard, Officer!';
      this.$('q1-subtitle').textContent = 'Fire Doors on Ships · Types, Operation, Performance & Inspection';
      this.$('q1-rule-tag').textContent = 'SOLAS II-2 · Fire divisions';
      this.$('q1-lesson-tabs').hidden = true;
      this.$('q1-footer-back').textContent = 'Start Mission 1 →'; this.$('q1-footer-back').hidden = false;
      this.$('q1-footer-note').textContent = 'Your briefing with Training Officer Sarah';

      this.$('q1-content').innerHTML = `
        <div class="q1-layout q1-intro-layout">
          <div class="q1-panel q1-intro-panel">
            <div class="q1-eyebrow">Your safety mission starts here</div>
            <h2>One closed door.<br>One contained fire.</h2>
            <p class="q1-intro-caption">Welcome aboard, Officer. I’m Sarah. You are the ship’s fire safety inspection officer. Let’s make sure every fire door is ready.</p>
            <div class="q1-briefing-points">
              <div><span class="q1-briefing-icon">${ring()}</span><div><h3>Fire doors stop the spread</h3><p>They restrict fire and smoke and protect the escape routes.</p></div></div>
              <div><span class="q1-briefing-icon">05</span><div><h3>Complete five missions</h3><p>Importance, types, magnetic holders, inspection and a final challenge.</p></div></div>
              <div><span class="q1-briefing-icon">80</span><div><h3>Score 80 points to pass</h3><p>Missions 1–4 earn 15 points each; the Final Mission earns 40.</p></div></div>
            </div>
            <div class="q1-officer-comms-bar">
              <span class="q1-voice-dot"></span>
              <strong class="q1-voice-state-text" role="status">Meet Training Officer Sarah</strong>
              <button class="q1-sarah-replay" id="q1-intro-listen">▶ Hear introduction</button>
            </div>
            <button class="q1-primary q1-hero-start-btn" id="q1-intro-start">Start Mission 1 <span>→</span></button>
            <button type="button" class="q1-quiet" id="q1-replay-opening">↻ Replay Opening</button>
          </div>
          <div class="q1-intro-stage">
            ${this.sarahStage('greeting', 'q1-intro-officer', 'Training Officer Sarah welcoming you on the sunlit ship deck')}
            <div class="q1-intro-nameplate"><div class="q1-nameplate-title">Training Officer Sarah</div><span>Your onboard safety guide</span></div>
          </div>
        </div>
        <div class="q1-vessel-ribbon"><strong>FIRE SAFETY INSPECTION</strong><span>Accommodation · corridors · galley · control stations</span><span>01 / Importance · 02 / Types · 03 / Holders · 04 / Inspection · 05 / Final</span></div>
      `;

      this.$('q1-intro-start').onclick = () => this.showQuestion();
      this.$('q1-replay-opening').onclick = () => window.MissionOpening?.open();
      this.$('q1-intro-listen').onclick = () => {
        this.muted = false;
        this.updateSound();
        this.speak(INTRO_SPEECH);
      };

      // Narration starts on a user gesture through the introduction button.
    }

    pause() {
      clearTimeout(this.timer);
      this.timer = null;
      this.playing = false;
      this.narrator.stop();
      const b = this.$('q1-play');
      if (b) {
        b.textContent = '▶ Play Walkthrough';
        b.setAttribute('aria-pressed', 'false');
      }
      this.$('q1-ship')?.classList.add('q1-paused');
    }

    /* ==========================================================================
       2. QUESTION 1 WITH PROMINENT OFFICER SARAH (Challenge 01)
       ========================================================================== */
    arrangeLearningCards(isLesson = false) {
      this.root.classList.toggle('q1-lesson-mode', isLesson);
      const layout = this.$('q1-content').querySelector('.q1-layout');
      const panel = layout.querySelector('.q1-panel');
      const visual = layout.querySelector('.q1-visual');
      const guide = visual.querySelector('.q1-officer-presenter-card');
      layout.classList.add('q1-learning-layout');
      if (isLesson) layout.classList.add('q1-lesson-layout');
      guide.classList.add('q1-guide-card');
      guide.setAttribute('aria-label', 'Training Officer Sarah on the ship deck');
      // Keep content first in DOM order as well as visually, including on mobile.
      layout.append(panel, guide);
      if (isLesson) {
        const copy = document.createElement('div');
        copy.className = 'q1-lesson-copy';
        const pager = panel.querySelector('.q1-pager');
        while (panel.firstElementChild !== pager) copy.append(panel.firstElementChild);
        const navigation = document.createElement('div');
        navigation.className = 'q1-lesson-navigation';
        navigation.append(pager, panel.querySelector('#q1-play'), panel.querySelector('.q1-lesson-controls'));
        panel.append(copy, visual, navigation);
      } else {
        // Client correction: the "Explore the vessel & lifebuoy" dropdown is removed from Question 1.
        visual.hidden = true;
        panel.append(visual);
      }
    }

    showQuestion(preserve = false) {
      this.setSarahPoses('thinking', 'explaining');
      this.pause();
      this.enter();
      this.mode = 'question';
      this.root.classList.remove('q1-intro-mode');
      this.root.classList.remove('q1-answered');
      if (!preserve) {
        this.selected = null;
        this.submitted = false;
        this.correct = false;
      }
      // Answer order is shuffled for every new attempt (new game, Play Again, back from review).
      if (!preserve || !this.order) this.order = window.LMFlow ? window.LMFlow.order(['A','B','C','D'], this.order) : ['A','B','C','D'];
      const optionText = { A: '14', B: '8', C: '10', D: 'Owner’s discretion' };

      this.$('q1-progress-text').textContent = 'Challenge 01 / 05';
      this.$('q1-eyebrow').textContent = '01 / Carriage Requirement · SOLAS III';
      this.$('q1-title').textContent = 'Ready Before It’s Needed.';
      this.$('q1-subtitle').textContent = 'Your first task: confirm the required number of lifebuoys on board.';
      this.$('q1-lesson-tabs').hidden = true;
      this.$('q1-footer-back').textContent = '← Mission Intro'; this.$('q1-footer-back').hidden = false;
      this.$('q1-footer-note').textContent = 'SOLAS Ch. III Reg. 7 & 32 · 250m Tanker Specification';

      const currentPose = this.submitted ? (this.correct ? 'thumbsup' : 'concerned') : 'pointing';
      const currentAvatar = this.submitted ? (this.correct ? 'happy' : 'concerned') : 'talking';

      this.$('q1-content').innerHTML = `
        <div class="q1-layout q1-question-layout">
          <!-- Left Column: Ship Deck, Officer Sarah Presenter & Model Inspection -->
          <div class="q1-visual">
            <div class="q1-scene-meta">
              <div>
                <div class="q1-scene-label">Statutory Inspection Vessel</div>
                <h2>M.T. Training</h2>
              </div>
              <span class="q1-vessel-type">Oil Tanker · 250 m LOA</span>
            </div>

            <!-- Top: Interactive Tanker SVG -->
            <div class="q1-ship-wrap" id="q1-ship">${shipSVG()}</div>

            <!-- Middle: Training Officer Sarah Presenter & Speech Bubble -->
            <div class="q1-officer-presenter-card">
              <div class="q1-officer-figure-wrap">
                ${this.sarahStage(this.sarahPoses ? this.sarahPoses.rest : 'thinking', 'q1-officer-figure', 'Training Officer Sarah standing on the ship deck', 'q1-officer-figure')}
              </div>
              <div class="q1-officer-bubble">
                <div class="q1-bubble-header">
                  <div class="q1-avatar-circle">
                    <img src="${this.getAvatarSrc(currentAvatar)}" alt="Sarah Avatar"/>
                  </div>
                  <div>
                    <strong class="q1-bubble-name">Training Officer Sarah</strong>
                    <span class="q1-bubble-callsign"><span class="q1-voice-dot"></span> YOUR SAFETY GUIDE</span>
                  </div>
                  ${soundWaveSvg}
                  <button class="q1-sarah-replay-btn" id="q1-question-listen">▶ Hear Sarah</button>
                </div>
                <p id="q1-officer-dialogue" class="q1-bubble-text">
                  ${this.submitted
                    ? (this.correct
                        ? 'Fantastic job, Officer! That is 100% correct! At 200 metres and over, our 250 metre oil tanker requires at least 14 lifebuoys! Explore the carriage breakdown below.'
                        : 'Not quite, Officer, but keep your chin up! Carriage requirements depend strictly on ship length! Let’s review the statutory categories, then give it another shot!')
                    : '“You are inspecting the ship’s lifesaving equipment! Confirm the required number of lifebuoys for this 250 metre oil tanker!”'
                  }
                </p>
              </div>
            </div>

            <!-- Bottom: Facts & 3D Inspect Trigger -->
            <div class="q1-inspect-row">
              <button class="q1-inspect" id="q1-inspect">${ring()} Inspect 3D Lifebuoy Model ↗</button>
              <span class="q1-diagram-note">Vessel illustration · top view arrangement</span>
            </div>

            <dl class="q1-facts">
              <div><dt>Vessel Type</dt><dd>Oil Tanker</dd></div>
              <div><dt>Deadweight</dt><dd>100,000 t</dd></div>
              <div><dt>Length Overall</dt><dd>250 metres</dd></div>
            </dl>
          </div>

          <!-- Right Column: Statutory Inquiry & Tactics -->
          <div class="q1-panel">
            <div class="q1-eyebrow">Challenge 01 · Statutory Inquiry</div>
            <h2>How many lifebuoys<br>must this ship carry?</h2>
            <p>Your ship is an oil tanker of 100,000 tonnes deadweight and a length of 250 metres.</p>

            <div class="q1-options" role="radiogroup" aria-label="Number of lifebuoys">
              ${this.order.map((key, i) => `
                <button class="q1-choice" role="radio" aria-checked="false" data-answer="${key}" data-letter="${'ABCD'[i]}">
                  <span class="q1-letter">${'ABCD'[i]}</span>
                  <span class="q1-answer">${optionText[key]}</span>
                </button>
              `).join('')}
            </div>

            <div id="q1-feedback" role="status" aria-live="polite" hidden></div>

            <button id="q1-submit" class="q1-primary" disabled>Check Answer <span>→</span></button>
            <button id="q1-review" class="q1-play" hidden>Review the Carriage Requirements →</button>
            <div class="q1-narrator">
              <span></span>Select one answer, then check your response.
            </div>
          </div>
        </div>
      `;

      this.arrangeLearningCards();
      this.root.querySelectorAll('[data-answer]').forEach(b => b.onclick = () => this.select(b.dataset.answer));
      this.$('q1-submit').onclick = () => this.submit();
      this.$('q1-review').onclick = () => this.showLesson(0);
      this.$('q1-inspect').onclick = () => this.openModel();
      this.$('q1-question-listen').onclick = () => {
        this.muted = false;
        this.updateSound();
        this.speak(this.sceneSpeech());
      };

      if (this.selected) this.select(this.selected, true);
      if (this.submitted) this.renderFeedback();

      this.$('q1-title').focus({preventScroll:true});
      this.speak(this.sceneSpeech());
    }

    select(key, restore = false) {
      if (this.submitted && !restore) return;
      this.selected = key;
      this.root.querySelectorAll('[data-answer]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.answer === key)));
      this.$('q1-submit').disabled = false;
    }

    submit() {
      if (this.submitted) {
        // Correct → explore the requirements. Wrong → the review comes first (no "Try Again").
        this.reviewing = !this.correct;
        this.showLesson(0);
        return;
      }
      if (!this.selected) return;

      this.submitted = true;
      this.correct = (this.selected === 'A');
      this.reviewing = !this.correct;
      if (this.correct && !this.awarded) {
        this.awarded = true;
        this.game.addScore(20);
      }
      this.game.hasSubmitted = true;
      this.game.selectedOption = this.selected;
      this.renderFeedback();
      this.speak(this.sceneSpeech());
      const go = () => { this.reviewing = !this.correct; this.showLesson(0); };
      if (window.LMFlow) setTimeout(() => window.LMFlow.feedback(this.correct
        ? { correct: true, title: '14 lifebuoys required!', text: 'At 200 m length and over, cargo ships must carry at least 14 lifebuoys under SOLAS Chapter III.', action: 'Explore the requirements', onAction: go }
        : { correct: false, title: 'Let’s review the regulations.', text: 'The minimum number is set strictly by the ship’s length. Go through the requirements, then answer the question again.', action: 'Review the requirements', onAction: go }), 450);
    }

    renderFeedback() {
      const f = this.$('q1-feedback');
      f.hidden = false;
      f.className = 'q1-feedback' + (this.correct ? '' : ' q1-error');
      f.innerHTML = this.correct
        ? '<strong>Fantastic! 14 lifebuoys required!</strong>At 200m length and over, cargo ships must carry at least 14 lifebuoys under SOLAS Chapter III.'
        : '<strong>Not quite! Let’s review the regulations.</strong>The minimum number is determined strictly by vessel length. Explore the requirements to see why.';

      this.root.classList.add('q1-answered');
      this.root.querySelectorAll('[data-answer]').forEach(b => {
        b.disabled = true;
        b.classList.toggle('q1-wrong', !this.correct && b.dataset.answer === this.selected);
        b.classList.toggle('q1-correct', this.correct && b.dataset.answer === 'A');
        b.classList.toggle('q1-dimmed', this.correct ? b.dataset.answer !== 'A' : b.dataset.answer !== this.selected);
      });

      this.$('q1-submit').disabled = false;
      this.$('q1-submit').innerHTML = this.correct ? 'Explore the Requirements <span>→</span>' : 'Review the Requirements <span>→</span>';
      this.$('q1-review').hidden = true;

      // Update Sarah's pose and dialogue
      const fig = this.$('q1-officer-figure');
      if (fig && fig.tagName === 'IMG') fig.src = this.getSceneSrc();
      if (this.correct) this.setSarahPoses('thumbsup');
      else this.setSarahPoses('thinking', 'explaining');
      this.setPose(this.sarahPoses.rest);

      const dial = this.$('q1-officer-dialogue');
      if (dial) {
        dial.textContent = this.correct
          ? 'Fantastic job, Officer! That is 100% correct! At 200 metres and over, our 250 metre oil tanker requires at least 14 lifebuoys! Explore the carriage breakdown below.'
          : 'Not quite, Officer, but keep your chin up! Carriage requirements depend strictly on ship length! Let’s review the statutory categories, then give it another shot!';
      }
    }

    currentSpeech() {
      if (this.beat < 4) return TIERS[this.beat].speech;
      return [
        'At least two lifebuoys carry both a self-igniting light and a self-activating smoke signal! This illustration shows one ready at each navigation bridge wing for instant quick release!',
        'At least one lifebuoy on each side is fitted with a buoyant lifeline! These are completely separate from lifebuoys fitted with lights and smoke!',
        'At least half the total lifebuoys must have self-igniting lights, equally distributed on both sides! For fourteen lifebuoys, this ship carries eight: four per side!',
        'At least one lifebuoy must be stowed near the stern! This is a statutory location requirement, already counted within the vessel’s total!',
        'Excellent work! Your 250 metre oil tanker requires at least fourteen lifebuoys! Ship length sets the carriage total, and attachments ensure complete emergency readiness!'
      ][this.beat - 4];
    }

    /* ==========================================================================
       3. STEP-BY-STEP LESSON WALKTHROUGH WITH OFFICER SARAH
       ========================================================================== */
    showLesson(beat = 0, keepPlaying = false) {
      if (!keepPlaying) this.pause();
      else {
        clearTimeout(this.timer);
        this.narrator.stop();
      }
      this.enter();
      this.mode = 'lesson';
      this.root.classList.remove('q1-intro-mode');
      this.beat = Math.max(0, Math.min(8, beat));
      const tier = this.beat < 4 ? TIERS[this.beat] : TIERS[3];
      const filter = this.beat < 4 || this.beat === 8 ? 'all' : ['mob','line','light','stern'][this.beat - 4];

      this.$('q1-progress-text').textContent = 'Challenge 01 / 05 · Review';
      this.$('q1-eyebrow').textContent = 'Carriage Regulations · SOLAS III';
      this.$('q1-title').textContent = 'The Right Number. In the Right Places.';
      this.$('q1-subtitle').textContent = 'Follow the requirements, one step at a time.';
      this.$('q1-lesson-tabs').hidden = false;
      this.$('q1-lesson-tabs').querySelectorAll('span').forEach((s, i) => s.classList.toggle('active', i === (this.beat < 4 ? 0 : this.beat < 8 ? 1 : 2)));
      this.$('q1-footer-back').textContent = '← Back to Question'; this.$('q1-footer-back').hidden = false;
      this.$('q1-footer-note').textContent = 'Illustrative arrangement · Follow the vessel’s approved LSA plan';

      let panel = '';
      if (this.beat < 4) {
        panel = `
          <div class="q1-eyebrow">Ship Length · ${this.beat+1} of 4</div>
          <div class="q1-count">${tier.count}<small>lifebuoys minimum</small></div>
          <h2>${escapeHTML(tier.label)}</h2>
          <p class="q1-step-caption">${tier.speech}</p>
          <div class="q1-stat-note">${this.beat === 3 ? 'Your vessel is 250 m long, so it belongs in this category.' : 'The minimum changes at 100 m, 150 m and 200 m. Exactly 100 m belongs in the 10-lifebuoy category.'}</div>
        `;
      } else if (this.beat < 8) {
        const info = [
          ['Light + smoke','Two ready at the bridge','2', 'At least two lifebuoys carry both a self-igniting light and a self-activating smoke signal, with quick release from the navigation bridge.','One combined light-and-smoke device is shown beside each lifebuoy. These two count within the ship’s total.'],
          ['Buoyant lifelines','One on each side','2','At least one lifebuoy on each side is fitted with a buoyant lifeline.','These lifebuoys are separate from those equipped with lights and smoke.'],
          ['Self-igniting lights','At least half, on both sides','8','At least half the total must carry self-igniting lights, equally distributed on both sides.','For 14 lifebuoys, this example uses 8 lights: 4 per side. The 2 bridge-wing light-and-smoke units are included.'],
          ['Stern position','Keep one ready aft','1+','At least one lifebuoy must be stowed near the stern.','The stern lifebuoy is included in the total. A location requirement does not add another lifebuoy.']
        ][this.beat - 4];
        panel = `
          <div class="q1-eyebrow">Placement · ${this.beat-3} of 4</div>
          <div class="q1-step-icon">${equipmentIcon(filter)}<strong>${info[2]}</strong><span style="font-size:11px;color:#6c8180">${info[0]}</span></div>
          <h2>${info[1]}</h2>
          <p class="q1-step-caption">${info[3]}</p>
          <div class="q1-stat-note">${info[4]}</div>
        `;
      } else {
        panel = `
          <div class="q1-eyebrow">Challenge 01 · Recap</div>
          <h2>Your tanker needs<br>at least 14 lifebuoys.</h2>
          <p>A 250 m cargo ship falls in the “200 m and over” category.</p>
          <table class="q1-summary-table" aria-label="Example arrangement of 14 lifebuoys">
            <tbody>
              <tr><td>Combined light + smoke</td><td>2</td></tr>
              <tr><td>Light only</td><td>6</td></tr>
              <tr><td>Buoyant lifeline</td><td>2</td></tr>
              <tr><td>Plain, including the stern buoy</td><td>4</td></tr>
              <tr><td>Total in this example</td><td>14</td></tr>
            </tbody>
          </table>
          <p>The 2 combined units + 6 light-only units give 8 light-equipped lifebuoys.</p>
        `;
      }

      const lessonPose = this.beat === 8 ? 'thumbsup' : (this.beat >= 4 ? 'pointing' : 'explaining');
      const lessonAvatar = this.beat === 8 ? 'happy' : 'talking';
      this.setSarahPoses(lessonPose);

      this.$('q1-content').innerHTML = `
        <div class="q1-layout">
          <!-- Left Column: Vessel Stage, Length Controls & Officer Sarah Instructor -->
          <div class="q1-visual">
            <div class="q1-scene-meta">
              <div>
                <div class="q1-scene-label">${this.beat < 4 ? 'Minimum Carriage' : '250 m Oil Tanker · 14 Lifebuoys Total'}</div>
                <h2>${this.beat < 4 ? escapeHTML(tier.label) : this.beat === 8 ? 'The Complete Arrangement' : 'One Requirement at a Time'}</h2>
              </div>
              <span class="q1-vessel-type">Illustrative Deck Plan</span>
            </div>

            <!-- Top: Ship SVG -->
            <div class="q1-ship-wrap" id="q1-ship">${shipSVG({count:tier.count,markers:true,filter,length:tier.length,showAttachments:this.beat>=4})}</div>

            ${this.beat < 4 ? `
              <div class="q1-length-picker" aria-label="Cargo ship length categories">
                ${TIERS.map((t,i) => `<button data-tier="${i}" aria-pressed="${i===this.beat}">${escapeHTML(t.label)}</button>`).join('')}
              </div>
            ` : ''}

            <!-- Middle: Officer Sarah Explaining the Rule -->
            <div class="q1-officer-presenter-card">
              <div class="q1-officer-figure-wrap">
                ${this.sarahStage(lessonPose, 'q1-officer-figure', 'Training Officer Sarah on the ship deck')}
              </div>
              <div class="q1-officer-bubble">
                <div class="q1-bubble-header">
                  <div class="q1-avatar-circle">
                    <img src="${this.getAvatarSrc(lessonAvatar)}" alt="Sarah Avatar"/>
                  </div>
                  <div>
                    <strong class="q1-bubble-name">Training Officer Sarah</strong>
                    <span class="q1-bubble-callsign"><span class="q1-voice-dot"></span> MARITIME EXPLANATION</span>
                  </div>
                  ${soundWaveSvg}
                  <button class="q1-sarah-replay-btn" id="q1-lesson-replay">▶ Replay Sarah</button>
                </div>
                <p class="q1-bubble-text">${escapeHTML(this.currentSpeech())}</p>
              </div>
            </div>

            <div class="q1-inspect-row">
              <button class="q1-inspect" id="q1-inspect">${ring()} Inspect 3D Lifebuoy Model ↗</button>
              <span class="q1-diagram-note">${this.beat < 4 ? 'Count the rings; attachments explained next.' : this.beat === 8 ? 'All 14 lifebuoys in this example.' : 'Highlighted rings show the current requirement.'}</span>
            </div>
          </div>

          <!-- Right Column: Statutory Lesson Panel -->
          <div class="q1-panel">
            ${panel}
            <div class="q1-pager" aria-label="Step ${this.beat+1} of 9">
              ${Array.from({length:9}, (_,i) => `<span class="${i<=this.beat?'done':''}"></span>`).join('')}
            </div>
            <button class="q1-play" id="q1-play" aria-pressed="${this.playing}">
              ${this.playing ? 'Ⅱ Pause Walkthrough' : '▶ Play Walkthrough'}
            </button>
            <div class="q1-lesson-controls">
              <button class="q1-quiet" id="q1-prev" ${this.beat === 0 ? 'disabled' : ''}>← Back</button>
              <button class="q1-quiet" id="q1-repeat" aria-label="Replay this explanation">↻ Replay</button>
              <button type="button" class="q1-quiet" id="q1-skip-learning">Skip Learning →</button>
              <button class="q1-primary" id="q1-next">
                ${this.beat === 8 ? (this.correct ? 'Next Challenge (Q2)' : 'Back to Question 1') : 'Next'} <span>→</span>
              </button>
            </div>
          </div>
        </div>
      `;

      this.arrangeLearningCards(true);
      const reviewing = !!(this.reviewing && !this.correct);
      this.root.classList.toggle('lf-reviewing', reviewing);
      if (reviewing) {
        this.maxBeat = Math.max(this.maxBeat || 0, this.beat);
        this.root.querySelectorAll('[data-tier]').forEach(b => { if (Number(b.dataset.tier) > this.maxBeat) b.disabled = true; });
        const copy = this.root.querySelector('.q1-lesson-copy') || this.root.querySelector('.q1-panel');
        if (copy && !copy.querySelector('.lf-review-banner')) copy.insertAdjacentHTML('afterbegin', '<p class="lf-review-banner">Review all steps, then answer Question 1 again.</p>');
      }
      this.root.querySelectorAll('[data-tier]').forEach(b => b.onclick = () => {
        this.showLesson(Number(b.dataset.tier));
      });
      this.$('q1-inspect').onclick = () => this.openModel();
      this.$('q1-prev').onclick = () => this.showLesson(this.beat - 1);
      this.$('q1-next').onclick = () => this.next();
      this.$('q1-skip-learning').onclick = () => this.skipLearning();
      this.$('q1-repeat').onclick = () => this.showLesson(this.beat);
      this.$('q1-play').onclick = () => this.playing ? this.pause() : this.play();
      this.$('q1-lesson-replay').onclick = () => {
        this.muted = false;
        this.updateSound();
        this.speak(this.currentSpeech());
      };

      if (keepPlaying) this.schedule();
      else this.speak(this.currentSpeech());
    }

    skipLearning() {
      if (!this.correct) return; // the review cannot be skipped after a wrong answer
      this.pause();
      this.game.currentChallengeIndex = 1;
      this.exit('scene-challenge');
    }

    next() {
      if (this.beat === 8) {
        this.pause();
        if (!this.correct) {
          this.reviewing = false; this.maxBeat = 0;
          this.showQuestion(false);
          return;
        }
        this.game.currentChallengeIndex = 1;
        this.exit('scene-challenge');
        return;
      }
      this.showLesson(this.beat + 1);
    }

    play() {
      this.playing = true;
      this.$('q1-ship')?.classList.remove('q1-paused');
      this.$('q1-play').textContent = 'Ⅱ Pause Walkthrough';
      this.$('q1-play').setAttribute('aria-pressed', 'true');
      this.schedule();
    }

    schedule() {
      clearTimeout(this.timer);
      this.speak(this.currentSpeech());
      const words = this.currentSpeech().split(/\s+/).length;
      const duration = Math.max(5500, words * 380 + 1000);
      this.timer = setTimeout(() => {
        if (!this.playing || this.root.hidden) return;
        const waitForSpeech = () => {
          if (!this.playing) return;
          if (!this.muted && this.narrator.speaking) {
            this.timer = setTimeout(waitForSpeech, 450);
            return;
          }
          if (this.beat === 8) this.pause();
          else this.showLesson(this.beat + 1, true);
        };
        waitForSpeech();
      }, duration);
    }

    async openModel() {
      this.pause();
      const dialog = this.$('q1-model-dialog');
      dialog.showModal();
      if (this.viewer?.loaded) {
        this.viewer.draw();
        return;
      }
      if (this.modelLoading) return;
      this.modelLoading = true;
      try {
        this.viewer = new LifebuoyViewer(this.$('q1-model-canvas'), this.$('q1-model-status'));
        await this.viewer.load();
      } catch (e) {
        this.$('q1-model-status').hidden = false;
        this.$('q1-model-status').textContent = e.message;
        console.warn('Lifebuoy model:', e);
      } finally {
        this.modelLoading = false;
      }
    }
  }

  /* Bootstrap and integration with original GameController */
  document.addEventListener('DOMContentLoaded', () => {
    const game = window.gameController;
    if (!game) return;

    const q = new QuestionOne(game);
    window.questionOne = q;

    const originalGo = game.goToScene.bind(game);
    game.goToScene = function(scene) {
      if (this.currentChallengeIndex === 0 && scene === 'scene-challenge') {
        q.showQuestion();
        return;
      }
      if (this.currentChallengeIndex === 0 && scene === 'scene-visualisation') {
        q.showLesson(0);
        return;
      }
      q.pause();
      q.root.hidden = true;
      document.body.classList.remove('q1-active');
      originalGo(scene);
    };

    const originalLoad = game.loadChallenge.bind(game);
    game.loadChallenge = function(index) {
      if (index === 0) {
        q.showQuestion();
        return;
      }
      originalLoad(index);
    };

    const restart = document.getElementById('replay-mission-btn') || document.getElementById('complete-restart-btn');
    restart?.addEventListener('click', () => {
      q.awarded = false;
      q.correct = false;
      q.submitted = false;
    });

    // Hash handling:
    if (location.hash === '#question' || location.hash === '#q1') {
      q.showQuestion();
    } else if (location.hash === '#lesson' || location.hash === '#walkthrough') {
      q.showLesson(0);
    } else {
      // Always start with the Mission Intro at the beginning!
      q.showIntro();
    }
  });
})();
