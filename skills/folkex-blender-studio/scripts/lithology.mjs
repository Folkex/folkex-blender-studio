// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Colour in sRGB. OpenGL tangent normal and linear RGB coverage, roughness, height.
export function scaleOf(width,unitsPerMetre=1){
  const span=width*unitsPerMetre;
  if(![width,unitsPerMetre,span].every(x=>Number.isFinite(x)&&x>0))throw RangeError("Expected a positive scale");
  return 1/span;
}
export function stoneSet(T,urls){
  const loader=new T.TextureLoader(),maps={};
  const ready=Promise.all(["colour","relief","surface"].map(key=>new Promise((resolve,reject)=>{
    if(!urls[key])throw TypeError("Missing stone "+key);
    const t=maps[key]=loader.load(urls[key],()=>resolve(t),undefined,reject);
    t.colorSpace=key==="colour"?T.SRGBColorSpace:T.NoColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;t.generateMipmaps=true;
  })));
  return {maps,ready,dispose(){Object.values(maps).forEach(t=>t.dispose())}};
}
// Install last on a static MeshStandardMaterial. The scan dimensions describe one repeat.
export function outcrop(T,m,maps,{width=2.7,unitsPerMetre=1}={}){
  const prior=m.onBeforeCompile,key=m.customProgramCacheKey,base=key.call(m);
  const controls={struck:{value:false},stoneSpan:{value:scaleOf(width,unitsPerMetre)}};
  for(const name of ["colour","relief","surface"]){
    if(!maps[name]?.isTexture)throw TypeError("Missing "+name);
    controls["rf_"+name]={value:maps[name]};
  }
  m.onBeforeCompile=function(sh,r){
    prior.call(this,sh,r);
    Object.assign(sh.uniforms,controls);
    sh.vertexShader="varying vec3 rfPoint;\n"+sh.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nrfPoint=(modelMatrix*vec4(position,1.)).xyz;");
    sh.fragmentShader=`varying vec3 rfPoint;
      uniform bool struck;
      uniform float stoneSpan;
      uniform sampler2D rf_colour,rf_relief,rf_surface;
    `+sh.fragmentShader.replace("#include <lights_physical_fragment>",`
      if(struck){
        vec3 axis=normalize(normal*mat3(viewMatrix));
        vec3 weights=pow(abs(axis),vec3(6.)); weights/=dot(weights,vec3(1.));
        vec3 p=rfPoint*stoneSpan;
        vec2 x=p.zy,y=p.xz,z=p.xy;
        vec3 pigment=texture2D(rf_colour,x).rgb*weights.x+texture2D(rf_colour,y).rgb*weights.y+texture2D(rf_colour,z).rgb*weights.z;
        vec3 props=texture2D(rf_surface,x).rgb*weights.x+texture2D(rf_surface,y).rgb*weights.y+texture2D(rf_surface,z).rgb*weights.z;
        vec2 a=texture2D(rf_relief,x).rg*2.-1.,b=texture2D(rf_relief,y).rg*2.-1.,c=texture2D(rf_relief,z).rg*2.-1.;
        vec3 ridge=vec3(0.,a.yx)*weights.x+vec3(b.x,0.,b.y)*weights.y+vec3(c,0.)*weights.z;
        float steep=1.-smoothstep(.49,.89,abs(axis.y));
        float exposed=steep*(1.-smoothstep(.33,.62,diffuseColor.g))*smoothstep(-2.,6.,rfPoint.y);
        float luma=dot(pigment,vec3(.28,.6,.12));
        vec3 granite=mix(vec3(luma),pigment,.42)*vec3(.95,1.06,1.16);
        float cavity=mix(.22,1.,props.r)*(.68+.58*props.b);
        diffuseColor.rgb=mix(diffuseColor.rgb,granite*cavity*(.56+1.8*diffuseColor.g),exposed*.86);
        normal=normalize(normal+mat3(viewMatrix)*(ridge-axis*dot(ridge,axis))*exposed*1.42);
        roughnessFactor=mix(roughnessFactor,clamp(props.g,.17,.98),exposed);
      }
      #include <lights_physical_fragment>
    `);
  };
  m.customProgramCacheKey=()=>base+"|rock-face";
  m.needsUpdate=true;
  return {update(on){controls.struck.value=!!on},dispose(){m.onBeforeCompile=prior;m.customProgramCacheKey=key;m.needsUpdate=true}};
}
