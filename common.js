// back button + scroll reveal for every concept page
document.body.insertAdjacentHTML('afterbegin','<a class="back" href="index.html" aria-label="Back to all designs"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>All designs</a>');
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach((el,i)=>{el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)});
// colour-scheme picker: pages define window.THEMES=[{n,c:[3 colours]}] and CSS html[data-t="i"]{--vars}; ?t=i deep-links a scheme
if(window.THEMES){
  const T=THEMES,root=document.documentElement,tp=document.createElement('div');tp.className='tp';
  tp.innerHTML='<button aria-label="Colour schemes" aria-expanded="false"></button><ul>'+T.map((t,i)=>`<li><button data-i="${i}">${t.c.map(c=>`<i style="background:${c}"></i>`).join('')}<span>${t.n}</span></button></li>`).join('')+'</ul>';
  document.body.appendChild(tp);
  const btn=tp.firstChild,set=i=>{
    i=+i>=0&&+i<T.length?+i:0;root.dataset.t=i;
    btn.innerHTML=T[i].c.map(c=>`<i style="background:${c}"></i>`).join('');
    tp.querySelectorAll('li button').forEach((b,n)=>b.classList.toggle('on',n==i));
    const u=new URL(location);u.searchParams.set('t',i);history.replaceState(null,'',u)};
  set(new URLSearchParams(location.search).get('t')||0);
  btn.onclick=e=>{e.stopPropagation();btn.setAttribute('aria-expanded',tp.classList.toggle('open'))};
  tp.querySelector('ul').onclick=e=>{const b=e.target.closest('button');if(b){set(b.dataset.i);tp.classList.remove('open')}};
  document.addEventListener('click',()=>tp.classList.remove('open'));
}
