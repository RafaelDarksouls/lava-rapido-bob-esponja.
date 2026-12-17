// Fundo subaquático animado: raios de luz, bolhas, flores e águas-vivas.
(() => {
  const canvas=document.getElementById("ocean-motion"); if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:true});
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let w=0,h=0,dpr=1,last=0,raf=0,bubbles=[],flowers=[],rays=[],jellies=[];
  const rand=(a,b)=>a+Math.random()*(b-a);
  function resize(){
    dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);
    bubbles=Array.from({length:Math.max(24,Math.min(58,Math.round(w/22)))},()=>({x:rand(-20,w+20),y:rand(0,h),r:rand(2.5,10),speed:rand(10,31),drift:rand(5,18),phase:rand(0,6.28),alpha:rand(.18,.48)}));
    flowers=Array.from({length:Math.max(5,Math.min(11,Math.round(w/140)))},()=>({x:rand(0,w),y:rand(0,h),size:rand(12,28),speed:rand(5,13),phase:rand(0,6.28),spin:rand(-.18,.18),color:Math.random()>.5?"#fff3c4":"#ff9db1"}));
    rays=Array.from({length:7},(_,i)=>({x:(i+.4)*w/7,width:rand(20,65),phase:rand(0,6)}));
    jellies=Array.from({length:Math.max(2,Math.min(4,Math.round(w/430)))},()=>({x:rand(0,w),y:rand(0,h),size:rand(17,32),speed:rand(7,14),phase:rand(0,6),alpha:rand(.16,.27)}));
    if(reduced.matches)draw(0,0);
  }
  function drawFlower(x,y,s,rot,color,alpha){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;ctx.fillStyle=color;
    for(let i=0;i<5;i++){ctx.rotate(Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-s*.62,s*.34,s*.66,0,0,Math.PI*2);ctx.fill();}
    ctx.beginPath();ctx.arc(0,0,s*.24,0,Math.PI*2);ctx.fillStyle="#ffe45b";ctx.fill();ctx.restore();
  }
  function drawJelly(x,y,s,t,alpha){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=alpha;ctx.fillStyle="#f5a9d5";ctx.strokeStyle="#fff8ef";ctx.lineWidth=1.4;
    ctx.beginPath();ctx.arc(0,0,s,Math.PI,Math.PI*2);ctx.quadraticCurveTo(s*.9,s*.8,0,s*.62);ctx.quadraticCurveTo(-s*.9,s*.8,-s,0);ctx.fill();ctx.stroke();
    for(let i=-1;i<=1;i++){const sway=Math.sin(t*1.8+i)*s*.17;ctx.beginPath();ctx.moveTo(i*s*.48,s*.42);ctx.quadraticCurveTo(i*s*.55+sway,s*1.05,i*s*.4-sway,s*1.45);ctx.stroke();}
    ctx.restore();
  }
  function draw(time,dt){
    ctx.clearRect(0,0,w,h);
    rays.forEach(r=>{const x=r.x+Math.sin(time*.00012+r.phase)*w*.045;const g=ctx.createLinearGradient(x,0,x+r.width,h);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(255,255,255,0)");ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+r.width,0);ctx.lineTo(x+r.width*2.3,h);ctx.lineTo(x+r.width*.8,h);ctx.closePath();ctx.fill();});
    bubbles.forEach(b=>{
      if(!reduced.matches){b.y-=b.speed*dt;b.x+=Math.sin(time*.0007+b.phase)*b.drift*dt;}
      if(b.y < -25){b.y=h+25;b.x=rand(0,w);}
      ctx.save();ctx.globalAlpha=b.alpha;const g=ctx.createRadialGradient(b.x-b.r*.35,b.y-b.r*.4,1,b.x,b.y,b.r);g.addColorStop(0,"rgba(255,255,255,.32)");g.addColorStop(1,"rgba(255,255,255,.02)");ctx.fillStyle=g;ctx.strokeStyle="rgba(255,255,255,.68)";ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle="#fff";ctx.globalAlpha=b.alpha*.85;ctx.beginPath();ctx.arc(b.x-b.r*.32,b.y-b.r*.34,Math.max(1,b.r*.15),0,6.283);ctx.fill();ctx.restore();
    });
    flowers.forEach(f=>{if(!reduced.matches){f.y-=f.speed*dt;f.x+=Math.sin(time*.00025+f.phase)*8*dt;}if(f.y < -50){f.y=h+45;f.x=rand(0,w);}drawFlower(f.x+Math.sin(time*.0004+f.phase)*9,f.y,f.size,time*.00015*f.spin+f.phase,f.color,.34);});
    jellies.forEach(j=>{if(!reduced.matches){j.y-=j.speed*dt;j.x+=Math.sin(time*.00035+j.phase)*9*dt;}if(j.y < -80){j.y=h+70;j.x=rand(0,w);}drawJelly(j.x+Math.sin(time*.0004+j.phase)*13,j.y,j.size,time*.001+j.phase,j.alpha);});
  }
  function tick(now){const dt=Math.min(.04,(now-last)/1000||0);last=now;if(!document.hidden)draw(now,dt);raf=requestAnimationFrame(tick);}
  addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",()=>{if(!document.hidden)last=performance.now();});
  resize();if(!reduced.matches)raf=requestAnimationFrame(tick);
  reduced.addEventListener?.("change",()=>{cancelAnimationFrame(raf);last=0;if(reduced.matches)draw(0,0);else raf=requestAnimationFrame(tick);});
})();

const menuButton=document.querySelector(".menu-button"),nav=document.querySelector(".main-nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(opened));menuButton.setAttribute("aria-label",opened?"Fechar menu":"Abrir menu");});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));}

const lightbox=document.querySelector(".lightbox"),lightboxImage=lightbox?.querySelector("img");
document.querySelectorAll(".gallery-card").forEach(card=>card.addEventListener("click",()=>{if(!lightbox||!lightboxImage)return;lightboxImage.src=card.dataset.full;lightboxImage.alt=card.querySelector("img")?.alt||"Fotografia ampliada";lightbox.showModal();}));
lightbox?.querySelector(".lightbox-close")?.addEventListener("click",()=>lightbox.close());
lightbox?.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close();});

const revealTargets=document.querySelectorAll(".hero-copy,.hero-visual,.info-strip,.section-heading,.about-content,.location-photo,.convenience-copy,.convenience-photo,.gallery-heading,.gallery-card,.contact-copy,.contact-details");
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  revealTargets.forEach((el,i)=>{el.classList.add("will-reveal");el.style.setProperty("--reveal-delay",`${(i%4)*75}ms`);});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealTargets.forEach(el=>observer.observe(el));
}
const topLink=document.querySelector(".floating-top");
addEventListener("scroll",()=>topLink?.classList.toggle("visible",scrollY>420),{passive:true});
