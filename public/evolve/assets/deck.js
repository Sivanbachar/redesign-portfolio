(function(){
const slides=[...document.querySelectorAll('.slide')];
const dots=document.getElementById('dots');
slides.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;a.setAttribute('aria-label',(s.querySelector('h1,h2')||{}).textContent||s.id);dots.appendChild(a)});
const dl=[...dots.children];
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');e.target.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');const k=slides.indexOf(e.target);dl.forEach((d,j)=>d.classList.toggle('on',j===k));document.getElementById('progress').style.width=((k+1)/slides.length*100)+'%'}})},{threshold:.35});
slides.forEach(s=>io.observe(s));
function cur(){let best=0,bd=1e9;slides.forEach((s,i)=>{const d=Math.abs(s.getBoundingClientRect().top);if(d<bd){bd=d;best=i}});return best}
document.addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();const n=slides[Math.min(slides.length-1,cur()+1)];n.scrollIntoView({behavior:'smooth'})}else if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();slides[Math.max(0,cur()-1)].scrollIntoView({behavior:'smooth'})}});
})();
