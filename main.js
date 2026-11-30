(function(){
var d=document,root=d.documentElement,btn=d.getElementById("burger"),dr=d.getElementById("drawer"),ov=d.getElementById("overlay"),cl=d.getElementById("mclose");
function openM(){dr.classList.add("on");ov.classList.add("on");btn.setAttribute("aria-expanded","true");root.style.overflow="hidden";cl.focus();}
function closeM(){dr.classList.remove("on");ov.classList.remove("on");btn.setAttribute("aria-expanded","false");root.style.overflow="";btn.focus();}
if(btn&&dr&&ov&&cl){btn.addEventListener("click",openM);cl.addEventListener("click",closeM);ov.addEventListener("click",closeM);
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&dr.classList.contains("on")){closeM();}});
var mq=window.matchMedia("(min-width:769px)");
var chk=function(){if(mq.matches&&dr.classList.contains("on")){dr.classList.remove("on");ov.classList.remove("on");btn.setAttribute("aria-expanded","false");root.style.overflow="";}};
if(mq.addEventListener){mq.addEventListener("change",chk);}else{mq.addListener(chk);}}
})();
