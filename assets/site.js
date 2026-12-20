(function(){var r=document.documentElement,k="theme";
function set(t){r.setAttribute("data-theme",t);var b=document.getElementById("theme");if(b)b.textContent=t=="dark"?"Light":"Dark"}
var s=null;try{s=localStorage.getItem(k)}catch(e){}
set(s||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
document.addEventListener("DOMContentLoaded",function(){set(r.getAttribute("data-theme"));
 document.getElementById("theme").onclick=function(){var t=r.getAttribute("data-theme")=="dark"?"light":"dark";set(t);try{localStorage.setItem(k,t)}catch(e){}};
 var m=document.getElementById("menu"),n=document.querySelector(".nav nav");m.onclick=function(){var o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)}})})();
