
(()=>{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
/* hero loop */
const srcs=[...document.querySelectorAll(".src")],meter=document.getElementById("meter"),out=document.getElementById("out"),okb=document.getElementById("okb");
let t=[];const at=(ms,f)=>t.push(setTimeout(f,ms));
function cycle(){
  t.forEach(clearTimeout);t=[];
  srcs.forEach(s=>s.classList.remove("on"));meter.style.width="0";out.classList.remove("on");okb.classList.remove("ok");okb.textContent="Potrdi";
  srcs.forEach((s,i)=>at(400+i*420,()=>s.classList.add("on")));
  at(700,()=>meter.style.width="100%");
  at(2900,()=>out.classList.add("on"));
  at(4800,()=>{okb.classList.add("ok");okb.textContent="Potrjeno ✓"});
  at(7600,cycle);
}
if(reduce){srcs.forEach(s=>s.classList.add("on"));meter.style.width="100%";out.classList.add("on")}
else{const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)cycle();else{t.forEach(clearTimeout);t=[]}}),{threshold:.3});so.observe(document.getElementById("stage"))}
/* pinned layers */
const pin=document.getElementById("pristop"),steps=[...document.querySelectorAll(".step")],scrs=[...document.querySelectorAll(".scr")],prog=document.getElementById("prog");
let cur=-1;
function onScroll(){
  if(innerWidth>1080){
    const r=pin.getBoundingClientRect(),total=pin.offsetHeight-innerHeight;
    const p=Math.min(1,Math.max(0,-r.top/total));
    const k=Math.min(3,Math.floor(p*4));
    prog.style.width=(p*100)+"%";
    if(k!==cur){cur=k;steps.forEach((s,i)=>s.classList.toggle("on",i===k));scrs.forEach((s,i)=>s.classList.toggle("on",i===k))}
  }
  const f=document.getElementById("float"),past=scrollY>innerHeight*.9,nearEnd=innerHeight+scrollY>document.body.scrollHeight-700;
  f.classList.toggle("off",!past||nearEnd);
}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);onScroll();
})();
