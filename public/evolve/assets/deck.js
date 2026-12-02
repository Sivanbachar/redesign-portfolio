(function(){
const slides=[...document.querySelectorAll('.slide')];
const dots=document.getElementById('dots');

slides.forEach(s=>{
  const a=document.createElement('a');
  a.href='#'+s.id;
  a.setAttribute('aria-label',(s.querySelector('h1,h2')||{}).textContent||s.id);
  dots.appendChild(a);
});
const dl=[...dots.children];

// Staggered funnel bars, each bar animates 180ms after the last
function animateBars(slide){
  slide.querySelectorAll('.frow .bar i').forEach((bar,i)=>{
    setTimeout(()=>{ bar.style.width=bar.dataset.w+'%'; }, 120+i*200);
  });
}

// Determine current slide by closest top to 0
function cur(){
  let best=0,bd=1e9;
  slides.forEach((s,i)=>{
    const d=Math.abs(s.getBoundingClientRect().top);
    if(d<bd){bd=d;best=i;}
  });
  return best;
}

const io=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting) return;
    // Tall slides (phones) can never reach 28% of their own height, so also accept a quarter of the viewport
    const vh=(e.rootBounds&&e.rootBounds.height)||window.innerHeight;
    if(e.intersectionRatio<.28 && e.intersectionRect.height<vh*.25) return;
    const s=e.target;
    s.classList.add('seen');
    animateBars(s);
    const k=slides.indexOf(s);
    dl.forEach((d,j)=>d.classList.toggle('on',j===k));
    document.getElementById('progress').style.width=((k+1)/slides.length*100)+'%';
  });
},{threshold:[0,.05,.1,.15,.2,.28],rootMargin:'0px 0px -10% 0px'});

slides.forEach(s=>io.observe(s));

document.addEventListener('keydown',e=>{
  if(['ArrowDown','PageDown',' '].includes(e.key)){
    e.preventDefault();
    slides[Math.min(slides.length-1,cur()+1)].scrollIntoView({behavior:'smooth'});
  } else if(['ArrowUp','PageUp'].includes(e.key)){
    e.preventDefault();
    slides[Math.max(0,cur()-1)].scrollIntoView({behavior:'smooth'});
  }
});
})();
