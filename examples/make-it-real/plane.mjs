// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";

// A fictional twin-engine survey aircraft. +Z is the exhaust end.
export function aircraft(){
  const craft=new T.Group();
  const paint=(color,name,params={})=>new T.MeshStandardMaterial({color,name,...params});
  const shell=paint(0xa9b4b9,"Enamel white"), dark=paint(0x323e4b,"Metal charcoal"),
    rim=paint(0x969f9f,"Aluminum rim"), line=paint(0x26303c,"Panel gap"),
    orange=paint(0xff4309,"Enamel signal"), glass=paint(0x0f425d,"Glass",{
      metalness:.48,roughness:.14}),warm=paint(0xe7480e,"Exhaust",{emissive:0xff3806,emissiveIntensity:1.12}),
    hot=paint(0xffb548,"Exhaust core",{emissive:0xff6c24,emissiveIntensity:3.2});
  function add(geo,m,x=0,y=0,z=0){
    const o=new T.Mesh(geo,m); o.position.set(x,y,z); craft.add(o); return o;
  }
  function ellipsoid(m,x,y,z,a,b,c){
    const o=add(new T.SphereGeometry(1,40,20),m,x,y,z);
    o.scale.set(a,b,c); return o;
  }
  function bar(m,x,y,z,w,h,l){
    return add(new T.BoxGeometry(w,h,l),m,x,y,z);
  }
  function cone(m,x,y,z,front,back,len){
    const o=add(new T.CylinderGeometry(back,front,len,36),m,x,y,z);
    o.rotation.x=Math.PI/2; return o;
  }
  function plate(m,vertices,offset){
    const verts=vertices.flat().concat(vertices.map(p=>p.map((v,i)=>v+offset[i])).flat());
    const ix=[0,1,2,0,2,3,4,6,5,4,7,6];
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      ix.push(i,i+4,j,j,i+4,j+4);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(verts,3));
    // Shared panel coordinates for both wings and vertical stabilizers.
    const uv=[];
    for(let i=0;i<verts.length;i+=3)
      uv.push((Math.abs(verts[i])+verts[i+1]*.68)/5.8,verts[i+2]/4.6);
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(ix); g.computeVertexNormals();
    const o=add(g.toNonIndexed(),m); o.geometry.computeVertexNormals(); m.side=T.DoubleSide;
    return o;
  }
  ellipsoid(shell,0,0,-1.24,1.18,.93,5.78);
  ellipsoid(dark,0,.12,2.68,.44,.4,2.42);
  ellipsoid(rim,0,.153,2.45,.386,.392,2.4);
  bar(orange,0,.87,-.37,.245,.098,2.45);
  const plumes=[],iris={value:false},burner={value:false};
  craft.userData.exhaust=(t,enabled,graded=false,aged=false)=>{
    iris.value=!!aged;
    burner.value=!!graded;
    for(const p of plumes){
      p.visible=enabled;
      p.material.uniforms.clock.value=t;
    }
  };
  cone(dark,0,0,-6.86,.034,.45,1.64);
  ellipsoid(line,0,.66,-2.54,.78,.59,2.22);
  ellipsoid(glass,0,.7,-2.54,.752,.6,2.14);
  ellipsoid(rim,0,.75,-2.1,.751,.545,.056);
  for(const s of [-1,1]){
    const wing=(m,a,b,y,front=0,back=1)=>{
      const pt=(t,f)=>[s*(.65+6.22*t),y+t*.19,(-3+4.93*t)*(1-f)+(2.92+.12*t)*f];
      return plate(m,[pt(a,front),pt(b,front),pt(b,back),pt(a,back)],[0,-.146,0]);
    };
    wing(shell,0,1,.057);
    wing(rim,.03,.98,.059,0,.023);
    wing(dark,.16,.68,.063,.728,.734);
    wing(orange,.78,.94,.067);
    wing(dark,.978,1,.069);
    wing(dark,.19,.77,.065,.8,.824);
    wing(rim,.19,.77,.064,.824,.996);
    for(let x of [.31,.47,.62,.76]) wing(line,x,x+.003,.072,.07,.992);
    wing(orange,.25,.77,.069,.043,.088);
    for(let j=0;j<9;j++)wing(line,.49+j*.012,.494+j*.012,.074,.37,.441);
    wing(dark,.15,.36,.072,.46,.493);
    wing(rim,.15,.36,.073,.38,.46);
    bar(rim,6.81*s,.255,2.52,.112,.123,1.74);
    ellipsoid(paint(0xffeed0,"Navigation",{emissive:s===1?0x09ff95:0xff0801,emissiveIntensity:5}),
      s*6.81,.29,2.23,.075,.065,.12);
    plate(shell,[[s*.55,.21,2.18],[s*3.92,.2,4.47],[s*3.83,.19,5.12],[s*.58,.22,4.73]],[0,-.16,0]);
    plate(orange,[[s*2.9,.221,3.82],[s*3.2,.221,4.01],[s*3.2,.221,5.01],[s*2.9,.221,4.99]],[0,-.03,0]);
    ellipsoid(shell,s*.96,0,-.08,.816,.77,4.32);
    cone(rim,s*.96,0,3.36,.722,.665,1.35);
    for(let j=0;j<6;j++) cone(j===1?rim:dark,s*.96,0,4+j*.16,.69-.023*j,.665-.023*j,.158);
    for(let i=0;i<20;i++){
      const angle=i*Math.PI/10;
      const fin=bar(rim,s*.96+.586*Math.cos(angle),.586*Math.sin(angle),4.61,.036,.076,.389);
      fin.rotation.z=angle;
    }
    cone(line,s*.96,0,4.9,.58,.55,.048);
    cone(warm,s*.96,0,4.93,.458,.447,.02);
    cone(hot,s*.96,0,4.948,.36,.35,.02);
    const glow=add(new T.CircleGeometry(.457,36),new T.ShaderMaterial({
      uniforms:{burner,iris},
      vertexShader:`varying vec2 p; void main(){p=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform bool burner,iris; varying vec2 p; void main(){
        float r=length(p)*2.;
        float light=pow(max(0.,1.-r),.79)*2.3+pow(.5+.5*cos(atan(p.y,p.x)*23.),3.)*.19;
        gl_FragColor=vec4(vec3(1.,.42,.125)*light+vec3(.22,.03,.005),1.);
        if(burner){
          float fins=.65+.35*cos(atan(p.y,p.x+.00001)*18.);
          float core=1.-smoothstep(.11,.83,r);
          float ring=exp(-pow(abs(r-.76)*13.,2.));
          vec3 glow=mix(vec3(1.04,.18,.036),vec3(2.5,1.28,.46),core);
          gl_FragColor.rgb=glow*(.85+.24*fins)*(1.-smoothstep(.81,1.,r))+
              vec3(.67,.16,.018)*ring*fins;
          if(iris){
            float width=max(.014,fwidth(r));
            float collar=smoothstep(.57-width,.63+width,r);
            float tip=smoothstep(.76-width,.83+width,r);
            float hotBand=exp(-pow(abs(r-.685)*9.,2.));
            vec3 alloy=mix(vec3(.028,.042,.067),vec3(.28,.13,.051),fins*.7);
            vec3 throat=alloy*(.4+.48*fins)+vec3(.78,.12,.016)*hotBand*(.45+fins*.51);
            gl_FragColor.rgb=mix(gl_FragColor.rgb*.87,throat,collar)*(1.-.63*tip);
          }
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s*.96,0,4.974);
    glow.userData.folkexSkip=true;
    const plume=new T.ShaderMaterial({
      blending:T.AdditiveBlending,transparent:true,depthWrite:false,uniforms:{clock:{value:0}},side:T.DoubleSide,
      vertexShader:`varying vec3 q; void main(){q=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 q; uniform float clock; void main(){
        float v=clamp(.5+q.z*.5,0.,1.);
        float radius=length(q.xy);
        float core=exp(-radius*radius*4.)*(1.-smoothstep(.48,1.,radius))*(.98+.02*sin(clock*38.));
        gl_FragColor=vec4(mix(vec3(1.,.2,.01),vec3(1.,.6,.23),v),core*(.22+.077*v));
      }`
    });
    const fire=add(new T.SphereGeometry(1,24,14),plume,s*.96,0,5.69);
    fire.scale.set(1.12,1.12,1.);
    plumes.push(fire);
    for(let j=0;j<5;j++) bar(line,s*.94,.744,1.02+j*.16,.53,.043,.041);
    bar(line,s*.9,.761,.084,.03,.041,1.8);
    const tail=(m,a,b,dx)=>{
      const start=t=>[s*(1.02+.94*t),.42+2.54*t,1.11+2.14*t];
      const end=t=>[s*(1.02+.94*t),.42+2.54*t,4.13+.131*t];
      const pts=[start(a),end(a),end(b),start(b)];
      for(const p of pts) p[0]+=s*dx;
      plate(m,pts,[-s*(.136+dx*2),0,0]);
    };
    tail(dark,0,1,0); tail(orange,.7,.94,.01); tail(shell,.54,.61,.012);
    for(let i=0;i<6;i++) bar(dark,s*.95,.744,1.55+i*.112,.52,.065,.06);
    bar(orange,s*.36,.865,.37,.086,.025,2.12);
    bar(dark,s*1.77,.22,.53,.158,.172,2.47);
  }
  return craft;
}
