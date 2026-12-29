// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Original winter club car. Local forward is -Z.
export function coupe(T){
  const root=new T.Group(),wheels=[],lamps=[];
  const paint=new T.MeshStandardMaterial({color:0xff4c16,metalness:.25,roughness:.27});
  paint.name="Rally enamel";
  const dark=new T.MeshStandardMaterial({color:0x112034,roughness:.38});
  const rubber=new T.MeshStandardMaterial({color:0x11141c,roughness:.82});
  const glass=new T.MeshStandardMaterial({color:0x163554,metalness:.55,roughness:.12});
  const chrome=new T.MeshStandardMaterial({color:0x9aa5b6,metalness:.85,roughness:.2});
  glass.name="Rally glazing";chrome.name="Rally chrome";
  const white=new T.MeshStandardMaterial({color:0xfaf4dd});
  const stop=new T.MeshBasicMaterial({color:new T.Color(4,.034,.009)});
  const lamp=new T.MeshBasicMaterial({color:new T.Color(3,2.4,1.45)});
  function part(geometry,m,x,y,z){
    const o=new T.Mesh(geometry,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;
    root.add(o);return o;
  }
  const box=(m,x,y,z,a,b,c)=>part(new T.BoxGeometry(a,b,c),m,x,y,z);
  function body(m,rows){
    const pts=[],idx=[];
    rows.forEach(([z,low,high,w,r],i)=>{
      pts.push(-w,low,z,w,low,z,r,high,z,-r,high,z);
      if(!i)return;
      const k=(i-1)*4;
      for(let j=0;j<4;j++){
        const a=k+j,b=k+(j+1)%4;idx.push(a,b,b+4,a,b+4,a+4);
      }
    });
    const end=rows.length*4-4;
    idx.push(0,2,1,0,3,2,end,end+1,end+2,end,end+2,end+3);
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);
    const g=geo.toNonIndexed();g.computeVertexNormals();return part(g,m,0,0,0);
  }
  body(paint,[[-2.12,.34,.74,.88,.91],[-1.5,.3,.91,.97,.94],[-.74,.28,.99,.96,.92],
    [1.36,.28,1.03,.98,.96],[2.04,.38,.96,.91,.93]]);
  body(glass,[[-1,.98,.99,.9,.89],[-.3,.98,1.5,.9,.72],[.69,.98,1.49,.91,.72],[1.63,1,1.03,.91,.87]]);
  box(paint,0,1.51,.18,1.49,.07,1.12);
  box(dark,0,.4,2.03,1.89,.21,.17);
  box(dark,0,.81,2.05,1.8,.235,.04);
  box(white,0,.58,2.056,.54,.145,.035);
  box(dark,0,1.34,1.84,2.07,.065,.32);
  for(const s of [-1,1]){
    box(paint,s*.615,1.16,1.83,.055,.34,.17);
    box(dark,s*.994,1.34,1.84,.04,.16,.36);
    box(stop,s*.63,.84,2.08,.49,.095,.024);
    box(stop,s*.834,.78,2.08,.08,.14,.03);
    box(paint,s*.79,1.264,1.11,.111,.68,.1).rotation.x=-1.09;
    box(dark,s*.825,1.235,.35,.066,.51,.072);
    box(paint,s*1.015,1.06,-.49,.24,.121,.19);
    box(lamp,s*.63,.67,-2.13,.38,.12,.032);
    box(white,s*.19,1.551,.17,.14,.009,1.1);
    box(white,s*.19,.991,1.84,.14,.016,.36).rotation.x=.106;
    box(white,s*.19,.626,2.05,.14,.36,.02);
    const tail=part(new T.CylinderGeometry(.07,.07,.22,16),chrome,s*.62,.29,2.07);
    tail.rotation.x=Math.PI/2;
    for(const z of [-1.35,1.32]){
      const wheel=part(new T.CylinderGeometry(.36,.36,.29,20),rubber,s*.92,.36,z);
      wheel.rotation.z=Math.PI/2;wheels.push(wheel);
      part(new T.CylinderGeometry(.22,.22,.3,14),chrome,s*.92,.36,z).rotation.z=Math.PI/2;
      box(paint,s*.946,.727,z,.206,.073,.84);
      box(dark,s*.947,.27,z+.38,.26,.36,.06);
    }
    const cone=part(new T.ConeGeometry(1.8,12,24,1,true),new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
      vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(1.,.82,.5,.24*v.y*v.y);}`
    }),s*.64,.61,-8.13);
    cone.castShadow=false;cone.rotation.x=Math.PI/2;lamps.push(cone);
  }
  return {root,wheels,lamps};
}
