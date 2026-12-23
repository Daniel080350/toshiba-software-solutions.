// Toshiba Software Solutions — Chiemela Daniel
// WhatsApp: +234 705 269 9841 | Email: chiemeladaniel40@gmail.com
const WHATSAPP_NUMBER = "2347052699841";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
function refreshIcons(){if(window.lucide)window.lucide.createIcons();}
menuButton?.addEventListener("click",()=>{
 const open=nav.classList.toggle("open");
 menuButton.setAttribute("aria-expanded",String(open));
 menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
 menuButton.innerHTML=open?'<i data-lucide="x"></i>':'<i data-lucide="menu"></i>';
 refreshIcons();
});
nav?.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
 const target=document.querySelector(link.getAttribute("href"));
 if(target){event.preventDefault();target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});history.replaceState(null,"",link.getAttribute("href"));}
 nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");
 if(menuButton)menuButton.innerHTML='<i data-lucide="menu"></i>';refreshIcons();
}));
const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}
 }),{threshold:.10,rootMargin:"0px 0px -35px 0px"});
 revealItems.forEach(item=>revealObserver.observe(item));
}else revealItems.forEach(item=>item.classList.add("visible"));
const header=document.querySelector(".site-header"),backToTop=document.querySelector(".back-to-top");
function handleScroll(){const y=window.scrollY||document.documentElement.scrollTop;header?.classList.toggle("scrolled",y>20);backToTop?.classList.toggle("visible",y>500);}
window.addEventListener("scroll",handleScroll,{passive:true});handleScroll();
backToTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
document.getElementById("contactForm")?.addEventListener("submit",event=>{
 event.preventDefault();const form=new FormData(event.currentTarget);
 const name=String(form.get("name")||"").trim(),email=String(form.get("email")||"").trim();
 const service=String(form.get("service")||"").trim(),message=String(form.get("message")||"").trim();
 if(!name||!email||!service||!message){alert("Please complete all fields before preparing your enquiry.");return;}
 const body=`Hello Toshiba Software Solutions,\\n\\nMy name is ${name}.\\nEmail: ${email}\\nService: ${service}\\n\\nProject details:\\n${message}`;
 const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
 const opened=window.open(url,"_blank","noopener,noreferrer");if(!opened)window.location.href=url;
});
refreshIcons();
