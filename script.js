(function(){
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(s){return document.querySelector(s)};
document.getElementById("y").textContent=new Date().getFullYear();

// loader
addEventListener("load",function(){setTimeout(function(){$("#loader").classList.add("done")},rm?0:1000)});
setTimeout(function(){$("#loader").classList.add("done")},3000);

// typing
var roles=["Python Developer","Software Developer","Web Developer","Tech Enthusiast"],ri=0,ci=0,del=false,el=$("#type");
function tick(){
 var w=roles[ri];
 if(rm){el.textContent=roles.join(" | ");return}
 el.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(tick,1400)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(tick,del?40:85);
}
tick();

// nav
var bar=$("#bar"),top=$("#top"),tl=$("#tl");
function onScroll(){
 bar.classList.toggle("s",scrollY>30);
 top.classList.toggle("show",scrollY>600);
 var r=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.7-r.top)/r.height));
 tl.style.setProperty("--p",(p*100)+"%");
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
top.onclick=function(){scrollTo({top:0})};
var menu=$("#menu"),links=$("#links");
menu.onclick=function(){var o=links.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
links.onclick=function(e){if(e.target.tagName==="A"){links.classList.remove("open");menu.setAttribute("aria-expanded","false")}};

// reveal
var rv=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window&&!rm){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
 rv.forEach(function(n,i){n.style.transitionDelay=(i%4)*70+"ms";io.observe(n)});
}else rv.forEach(function(n){n.classList.add("in")});

// mouse glow
var g=$("#glow");
if(!rm)addEventListener("mousemove",function(e){g.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"},{passive:true});

// character parallax
var vis=$(".vis");
if(!rm&&vis)addEventListener("mousemove",function(e){vis.style.setProperty("--mx",(e.clientX/innerWidth-.5)*2);vis.style.setProperty("--my",(e.clientY/innerHeight-.5)*2)},{passive:true});

// pause hero animation off-screen
if("IntersectionObserver" in window&&vis){new IntersectionObserver(function(es){vis.classList.toggle("paused",!es[0].isIntersecting)}).observe(vis)}

// particles
var cv=$("#bg");
if(!rm&&cv.getContext){
 var x=cv.getContext("2d"),W,H,P=[],cols=["139,92,246","77,124,255","34,211,238"],run=true;
 function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=[];var n=Math.min(55,Math.floor(W*H/26000));
  for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.8+.6,c:cols[i%3]})}
 size();addEventListener("resize",size);
 document.addEventListener("visibilitychange",function(){run=!document.hidden;if(run)draw()});
 function draw(){
  if(!run)return;x.clearRect(0,0,W,H);
  for(var i=0;i<P.length;i++){var a=P[i];a.x+=a.vx;a.y+=a.vy;
   if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
   x.fillStyle="rgba("+a.c+",.7)";x.beginPath();x.arc(a.x,a.y,a.r,0,6.3);x.fill();
   for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<120){x.strokeStyle="rgba("+a.c+","+(.12*(1-d/120))+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
  requestAnimationFrame(draw)}
 draw();
}

// contact form (mailto, no backend needed)
$("#cf").addEventListener("submit",function(e){
 e.preventDefault();
 var n=$("#n").value.trim(),em=$("#e").value.trim(),m=$("#m").value.trim();
 var body="Hi Aparna,\n\n"+m+"\n\nFrom: "+n+" ("+em+")";
 location.href="mailto:aparnaviswanadh190@gmail.com?subject="+encodeURIComponent("Portfolio message from "+n)+"&body="+encodeURIComponent(body);
 $("#st").textContent="Your email app should open now. If it doesn’t, write to aparnaviswanadh190@gmail.com directly.";
});
document.querySelector('[aria-disabled="true"]').addEventListener("click",function(e){e.preventDefault()});
})();
