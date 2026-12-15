(()=>{
  const navButton=document.querySelector('.menu-toggle');
  const nav=document.getElementById('mobile-nav');
  if(navButton&&nav){navButton.addEventListener('click',()=>{const opening=nav.hasAttribute('hidden');nav.toggleAttribute('hidden',!opening);navButton.setAttribute('aria-expanded',String(opening));navButton.setAttribute('aria-label',opening?'close navigation':'open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.hidden=true;navButton.setAttribute('aria-expanded','false')}))}
  const progress=document.querySelector('.scroll-progress');
  let ticking=false;
  function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{let height=document.documentElement.scrollHeight-innerHeight; if(progress)progress.style.width=(height>0?(scrollY/height)*100:0)+'%';ticking=false})}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets=document.querySelectorAll('.reveal');
  if(!reduce&&'IntersectionObserver' in window){let obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:.12});targets.forEach(el=>obs.observe(el))}else targets.forEach(el=>el.classList.add('visible'));
  const canvas=document.querySelector('.signal-field');
  if(canvas&&!reduce){const ctx=canvas.getContext('2d');if(!ctx)return;let cw=0,ch=0,mouse=0,t=0;const resize=()=>{const r=canvas.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);cw=r.width;ch=r.height;canvas.width=Math.floor(cw*d);canvas.height=Math.floor(ch*d);ctx.setTransform(d,0,0,d,0,0)};resize();addEventListener('resize',resize,{passive:true});const parent=canvas.parentElement;parent?.addEventListener('pointermove',e=>{const r=parent.getBoundingClientRect();mouse=(e.clientY-r.top)/r.height-.5},{passive:true});const animate=()=>{ctx.clearRect(0,0,cw,ch);t+=.011;for(let line=0;line<21;line++){let y=ch/2+(line-10)*10;ctx.beginPath();for(let x=0;x<=cw;x+=4){let env=Math.pow(Math.max(0,1-Math.abs(x-cw*.48)/(cw*.53)),1.8);let amp=(11+line*.7)*env;let oscillation=Math.sin(x*.022+t+line*.28)*Math.cos(x*.005-t*.4);let py=y+oscillation*amp+mouse*18*env;if(x===0)ctx.moveTo(x,py);else ctx.lineTo(x,py)}ctx.strokeStyle='rgba(255,255,255,'+(line%4===0?.19:.075)+')';ctx.lineWidth=line%4===0?1.1:.7;ctx.stroke()}requestAnimationFrame(animate)};animate()}
})();