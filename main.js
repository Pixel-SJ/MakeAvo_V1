(() => {
const toggle=document.querySelector(".menu-toggle"),menu=document.querySelector(".mobile-menu"),close=document.querySelector(".menu-close"),backdrop=document.querySelector(".menu-backdrop");
if(!toggle||!menu||!backdrop)return;
function setMenu(open){toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");menu.classList.toggle("open",open);menu.setAttribute("aria-hidden",String(!open));backdrop.hidden=!open;document.body.classList.toggle("menu-open",open);if(open)close?.focus();else toggle.focus()}
toggle.addEventListener("click",()=>setMenu(toggle.getAttribute("aria-expanded")!=="true"));close?.addEventListener("click",()=>setMenu(false));backdrop.addEventListener("click",()=>setMenu(false));menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open"))setMenu(false)});
const y=document.querySelector("#year");if(y)y.textContent=new Date().getFullYear();
// Reveal content as it enters the viewport; keep everything visible on older browsers.
const revealTargets=document.querySelectorAll(".division-card,.section-heading,.journey-panel,.journey-step,.about-card,.contact-panel");
if("IntersectionObserver" in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}
 }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
 revealTargets.forEach((el,index)=>{el.classList.add("scroll-reveal");el.style.setProperty("--reveal-delay",`${(index%3)*90}ms`);revealObserver.observe(el)});
}else{revealTargets.forEach(el=>el.classList.add("is-visible"))}
})();