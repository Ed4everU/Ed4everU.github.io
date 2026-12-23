(function(){var r=document.documentElement,k="theme";
function set(t){r.setAttribute("data-theme",t);var b=document.getElementById("theme");if(b)b.textContent=t=="dark"?"Light":"Dark"}
var s=null;try{s=localStorage.getItem(k)}catch(e){}
set(s||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
document.addEventListener("DOMContentLoaded",function(){set(r.getAttribute("data-theme"));
 document.getElementById("theme").onclick=function(){var t=r.getAttribute("data-theme")=="dark"?"light":"dark";set(t);try{localStorage.setItem(k,t)}catch(e){}};
 var m=document.getElementById("menu"),n=document.querySelector(".nav nav");m.onclick=function(){var o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)}})})();

document.addEventListener("DOMContentLoaded",function(){
 var IC='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"/></svg>',OK='<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
 document.querySelectorAll("pre").forEach(function(p){
  var w=document.createElement("div");w.className="prew";p.parentNode.insertBefore(w,p);w.appendChild(p);
  var b=document.createElement("button");b.type="button";b.className="copyb";b.innerHTML=IC;b.title='Copy';b.setAttribute('aria-label','Copy to clipboard');w.appendChild(b);
  b.onclick=function(){var t=p.textContent;
   function done(){b.innerHTML=OK;b.title='Copied';b.classList.add('ok');setTimeout(function(){b.innerHTML=IC;b.title='Copy';b.classList.remove('ok')},1600)}
   function old(){var a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}document.body.removeChild(a)}
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,old);else old()}})});
