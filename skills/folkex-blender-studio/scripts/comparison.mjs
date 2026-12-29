// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// The host supplies a fixed stage, two registered images and a native range control.
export function splitPosition(input){
  if(!Number.isFinite(input))throw new TypeError("Expected a numeric slider position");
  return Math.min(100,Math.max(0,input));
}
export function compare(stage,slider,{initial=50,change=()=>{}}={}){
  if(!stage?.style||slider?.type!=="range"||typeof change!=="function")
    throw new TypeError("Supply a stage, a range input and a change callback");
  const events=new AbortController(),options={signal:events.signal};
  slider.min="0";slider.max="100";slider.step="1";
  function set(value){
    const n=Math.round(splitPosition(value));
    slider.value=String(n);
    stage.style.setProperty("--split",n+"%");
    slider.setAttribute("aria-valuetext",n+"% before, "+(100-n)+"% after");
    change(n);
  }
  let active=null;
  function move(e){
    if(active!==e.pointerId)return;
    const box=stage.getBoundingClientRect();
    if(box.width>0)set((e.clientX-box.left)*100/box.width);
  }
  stage.addEventListener("pointerdown",e=>{
    if(e.button!==0||active!==null||slider.disabled)return;
    e.preventDefault();active=e.pointerId;stage.setPointerCapture(active);
    slider.focus({preventScroll:true});move(e);
  },options);
  stage.addEventListener("pointermove",move,options);
  stage.addEventListener("lostpointercapture",e=>{if(e.pointerId===active)active=null},options);
  slider.addEventListener("input",()=>set(slider.valueAsNumber),options);
  set(initial);
  return {set,dispose(){
    if(active!==null&&stage.hasPointerCapture(active))stage.releasePointerCapture(active);
    events.abort();active=null;
  }};
}
