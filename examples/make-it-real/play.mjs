// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
import * as T from "three";
import {realTime} from "../../skills/folkex-blender-studio/scripts/realtime.mjs";
import {controls,replay} from "../../skills/folkex-blender-studio/scripts/replay.mjs";

export function start(create){
  const $=id=>document.getElementById(id);
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(1280,720,false);
  $("stage").prepend(renderer.domElement);
  const game=create(T,renderer);
  renderer.info.autoReset=false;
  $("title").textContent=document.title=game.title;
  $("help").textContent=game.help;
  const auto=realTime({scene:game.scene,world:game.world,renderer,draw:game.draw});
  for(const layer of game.owned||[])auto.own(layer);
  game.adaptive=true;
  game.layers.unshift(["detailScale","Projected feature widths"],["routeFit","Route detail and quay limits"],["reach","Screen limits for rocks, shadows and facades"],["pixels","Projected detail limits"],["balance","Scale effects"]);
  let fixed=null;
  const tier=()=>fixed||($("tier").value==="auto"?auto.get():$("tier").value);
  $("tierBox").hidden=$("tuneBox").hidden=!game.adaptive;
  $("tier").onchange=()=>{auto.reset();draw()};
  $("tune").onchange=()=>{$("full").disabled=$("tune").checked};
  const verb=game.verb||"Drive";
  $("drive").textContent=verb;
  const held=new Set(),inputs=[];
  let time=6,playing=false,live=false,prior=0,before=false,busy=false;
  let effects=Object.fromEntries(game.layers.map(([k])=>[k,true]));
  const pose=()=>live?game.player():game.pose(time);
  const snapshot=()=>({...pose(),...game.state(),hud:$("hud").textContent});
  function draw(){
    const p=pose();
    renderer.info.reset();auto.render(p,effects,before,tier());
    $("hud").textContent=game.hud(p);
    $("clock").value=time;
    $("stamp").textContent=time.toFixed(2)+" s";
    $("swap").textContent=before?"Show upgrade":"Show original";
    $("mode").textContent=(live?(verb==="Drive"?"Driving":"Flying"):"Replay")+"  /  "+(before?"Original":"Enhanced")+(game.adaptive?" · "+tier():"");
    $("play").textContent=playing?"Pause":"Play";
    $("clock").disabled=busy||live;
  }
  function seek(original,t){before=original;time=t;draw()}
  function frame(now){
    if(playing&&!busy){
      if(game.adaptive&&$("tier").value==="auto"&&!document.hidden&&prior>0&&now>prior)
        auto.sample(now-prior);
      const dt=Math.min(.08,Math.max(0,(now-prior)/1000));
      if(live){game.step(dt,held);time=game.player().t;if(time>=20)playing=false}
      else time=(time+dt)%20;
      draw();
    }
    prior=now;requestAnimationFrame(frame);
  }
  function toggle(){before=!before;draw()}
  function run(){
    if(live&&time>=20){game.reset();time=0}
    auto.reset();playing=!playing;draw();
  }
  for(const [key,name] of game.layers){
    const label=document.createElement("label"),box=document.createElement("input");
    box.type="checkbox";box.checked=true;box.name=key;inputs.push(box);
    box.onchange=()=>{effects[key]=box.checked;before=false;draw()};
    label.append(box," "+name);$("layers").append(label);
  }
  $("play").onclick=run;$("swap").onclick=toggle;
  $("drive").onclick=()=>{
    auto.reset();live=!live;playing=live;time=0;game.reset();held.clear();
    $("drive").textContent=live?"End run":verb;
    draw();
  };
  $("clock").oninput=()=>{time=Number($("clock").value);playing=false;draw()};
  addEventListener("keydown",e=>{
    if(busy || e.altKey || e.ctrlKey || e.metaKey)return;
    if(e.code==="KeyB"&&!e.repeat)toggle();
    if(live&&e.code.startsWith("Arrow")){held.add(e.code);e.preventDefault()}
  });
  addEventListener("keyup",e=>held.delete(e.code));
  addEventListener("blur",()=>{held.clear();auto.reset();playing=false;if(!busy)draw()});
  for(const b of document.querySelectorAll("[data-key]")){
    b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held.add(b.dataset.key)};
    b.onlostpointercapture=()=>held.delete(b.dataset.key);
  }
  async function measure(device,progress,all=false,signal,tune=$("tune").checked){
    if(busy||live)throw new Error("End the run to compare the replay");
    const save={effects,before,time,playing};
    const selected=tier();
    if(tune&&(!game.adaptive||selected==="ultra"))throw new Error("Choose a lower quality tier for the comparison");
    const cases=controls(game.layers.map(a=>a[0])).slice(0,all&&!tune?undefined:2);
    if(tune)cases[0].effects=cases[1].effects;
    const lock=value=>{for(const k of ["tier","tune","desk"])$(k).disabled=value};
    const label=game.adaptive?" · "+(tune?"Ultra vs ":"")+selected:"";
    busy=true;playing=false;lock(true);
    return replay({device,route:game.title+" · 1280x720 · fixed route"+label,progress,signal,cases,
      select:c=>{fixed=tune&&c.original?"ultra":selected;effects=c.effects;before=!!c.original&&!tune},
      draw:t=>{time=t;draw();return renderer.info.render.calls},snapshot,
      restore(){fixed=null;busy=false;lock(false);({effects,before,time,playing}=save);draw()}});
  }
  let controller;
  $("measure").onclick=async()=>{
    if(controller){controller.abort();return}
    if(live){$("result").textContent="End the run first";return}
    controller=new AbortController();$("json").hidden=true;$("measure").textContent="Cancel";
    try{
      const r=await measure("Local browser",(id,i,n)=>$("result").textContent=(i+1)+" / "+n+" · "+id,$("full").checked,controller.signal);
      $("result").textContent="p95 · "+r.runs.slice(0,2).map(x=>x.p95Ms.toFixed(1)).join(" → ")+" ms";
      const a=$("json");if(a.href)URL.revokeObjectURL(a.href);
      a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:"application/json"}));a.hidden=false;
    }catch(e){$("result").textContent=e.message}
    finally{controller=null;$("measure").textContent="Measure"}
  };
  const inspect=()=>auto.inspect();
  $("audit").onclick=()=>{
    const report=inspect(),s=report.stats;
    $("inspection").hidden=false;
    $("auditTitle").textContent=$("mode").textContent+" · "+time.toFixed(2)+" s · "+s.calls+" draws · "+s.triangles.toLocaleString("en")+" triangles";
    $("actions").replaceChildren(...report.actions.map(a=>{
      const item=document.createElement("li");item.textContent=a.why+" "+a.check;return item;
    }));
    const link=$("saveAudit");if(link.href)URL.revokeObjectURL(link.href);
    link.href=URL.createObjectURL(new Blob([JSON.stringify({...report,time,view:$("mode").textContent},null,2)],{type:"application/json"}));
    link.hidden=false;
  };
  window.addEventListener("pagehide",e=>{if(!e.persisted){playing=false;auto.dispose();renderer.dispose()}});
  if(game.ready)game.ready.then(()=>{if(!live&&!playing)draw()});
  function resources(){
    // Count typed arrays on the world including inactive batches. Three tracks textures by count.
    const arrays=new Set();
    game.world.traverse(o=>{
      if(!o.isInstancedMesh)return;
      for(const a of [o.instanceMatrix,o.instanceColor])if(a?.array)arrays.add(a.array.buffer);
    });
    const instanceBytes=Array.from(arrays).reduce((bytes,a)=>bytes+a.byteLength,0);
    return {...renderer.info.memory,instanceBytes};
  }
  window.demo={seek,state:snapshot,measure,game,inspect,resources,stats:()=>({...renderer.info.render})};
  draw();requestAnimationFrame(frame);
}
