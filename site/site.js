// Shared header, menu, product pages, contact footer. Edit CONTACT / CATS here to change them everywhere.
const CONTACT={name:'Pragathi Udyog',phone:'+91 98XXX XXXXX',tel:'+910000000000',wa:'910000000000',
  addr:'Main Road, Sikar, Rajasthan 332001',hours:'Monday – Saturday · 10 AM – 8 PM',map:'Pragathi Udyog Sikar Rajasthan'};
// item = [name, description, image, x%, y%, zoom]
const CATS={
 'floor-tiles':{title:'Floor Tiles',menu:'Floor Tiles',intro:'Tiles for every room, from living areas to terraces.',cover:['living-floor',45,92,2],
  items:[['Glossy Vitrified','Mirror-bright finish for living rooms.','living-floor',45,92,2.2],['Wooden Look','Warm timber feel with tile durability.','kitchen-marble',25,97,2.6],['Large Format','Fewer joints for a seamless look.','living-floor',20,100,1.9],['Matte & Anti-skid','Safer grip for bathrooms and balconies.','kitchen-granite',35,99,2.6],['Kitchen Floors','Easy to clean, built for daily use.','kitchen-island',60,100,2.4],['Parking & Outdoor','Tough tiles for driveways and terraces.','living-floor',80,100,2]]},
 'wall-tiles':{title:'Wall Tiles',menu:'Wall Tiles',intro:'Marble looks, kitchen splashbacks and feature walls.',cover:['bath-green',15,40,1.8],
  items:[['Bathroom Walls','Marble-look tiles for a spa feel.','bath-green',23,37,2.4],['Marble Look','Natural veining without the upkeep.','bath-green',22,62,3],['Kitchen Backsplash','Wipe-clean walls behind the counter.','kitchen-island',50,48,2.8],['Living Room Walls','Subtle textures for feature walls.','living-floor',30,30,1.5],['Elevation Tiles','Weather-ready tiles for exteriors.','kitchen-granite',62,48,3.2]]},
 'sanitaryware':{title:'Sanitaryware',menu:'Sanitaryware',intro:'Wash basins, water closets and vanity units.',cover:['bath-basin',45,70,1.4],
  items:[['Wash Basins','Counter-top and wall-hung designs.','bath-basin',28,66,2.3],['Water Closets','Modern, easy-clean toilets.','bath-basin',66,76,2.4],['Vanity Units','Storage and style in one piece.','bath-green',70,80,2.4],['Pedestal Sets','Classic basins on a slim pedestal.','bath-basin',40,72,1.5]]},
 'fittings':{title:'Faucets & Fittings',menu:'Faucets & Fittings',intro:'Taps, showers and accessories to finish the bathroom.',cover:['bath-basin',22,58,2.6],
  items:[['Basin Mixers','Wall-mounted and deck-mounted taps.','bath-basin',20,56,3.4],['Overhead Showers','Wide rain showers for a full soak.','bath-green',28,14,2.8],['Hand Showers & Valves','Concealed valves, clean lines.','bath-green',36,47,4.2],['Towel Rails & Accessories','Matching brass and chrome finishes.','bath-green',92,28,3]]},
 'slabs':{title:'Slabs',menu:'Slabs',intro:'Large slabs for countertops, islands and wall cladding.',cover:['kitchen-marble',60,70,1.4],
  items:[['Kitchen Countertops','Seamless surfaces that look stunning.','kitchen-marble',60,62,2],['Island Slabs','Waterfall edges and bold veining.','kitchen-marble',70,75,1.8],['Wall Cladding','Floor-to-ceiling marble effect.','bath-green',23,37,2.4],['Vanity Tops','Elegant tops for bathroom vanities.','bath-green',80,58,2.8]]}
};
// SAMPLE CONTENT: replace with real brands, project photos (put them in img/) and real customer words.
const BRANDS=['RAK Ceramics','Astral','Brand 3','Brand 4','Brand 5','Brand 6'];
// [photo in img/, project title, place]
const PROJECTS=[['living-floor','Living room flooring','Sikar'],['bath-green','Marble bathroom','Sikar'],['kitchen-marble','Kitchen island','Sikar'],['bath-basin','Bathroom fittings','Sikar']];
// [quote, customer name, project]
const REVIEWS=[['Sample review. Your customer\u2019s own words about the tiles and service go here.','Customer name','Home flooring'],['Sample review. A few lines about how the team helped choose the design.','Customer name','Bathroom renovation'],['Sample review. A few lines about delivery, quality and after-sales help.','Customer name','Kitchen slab']];
const ICON={
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 01-13.4 7.8L3 21l1.3-4.4A9 9 0 1121 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.7a3.5 3.5 0 01-1.9-1.9l.7-.8-1-2z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'};
const wa=m=>`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(m)}`;
const cur=(document.body.dataset.page||'home');
const pic=([img,x,y,z],alt,cls='')=>`<div class="pic ${cls}"><img src="img/${img}.jpg" alt="${alt}" loading="lazy" decoding="async" style="object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%"></div>`;

// header + menu
const links=[['Home','index.html','home'],...Object.entries(CATS).map(([k,c])=>[c.menu,k+'.html',k])];
document.body.insertAdjacentHTML('afterbegin',`
<header class="bar"><a class="brand" href="index.html" aria-label="Pragathi Udyog home"><img src="img/rak-logo.svg" alt="RAK" width="86" height="34"><span>Pragathi<br>Udyog</span></a>
<button class="menu-btn" id="mb" aria-label="Open menu" aria-expanded="false" aria-controls="sheet">${ICON.menu}</button></header>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu"><div class="top"><small>Menu</small><button class="menu-btn" id="mc" aria-label="Close menu">${ICON.close}</button></div>
<nav>${links.map(([n,h,k])=>`<a href="${h}"${k==cur?' aria-current="page"':''}>${n}<span>→</span></a>`).join('')}<a href="index.html#projects" data-close>Projects<span>→</span></a><a href="index.html#reviews" data-close>Testimonials<span>→</span></a><a href="#contact" data-close>Contact<span>↓</span></a></nav>
<div class="cta"><a class="btn rose block" href="tel:${CONTACT.tel}">${ICON.phone}Call ${CONTACT.phone}</a><a class="btn ghost block" href="${wa('Hello Pragathi Udyog, I would like to enquire about your products.')}">${ICON.wa}WhatsApp</a></div></div>`);
const sheet=document.getElementById('sheet'),mb=document.getElementById('mb');
const setMenu=o=>{sheet.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)document.getElementById('mc').focus();else mb.focus({preventScroll:true})};
mb.onclick=()=>setMenu(true);document.getElementById('mc').onclick=()=>setMenu(false);
sheet.querySelectorAll('[data-close]').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet.classList.contains('open'))setMenu(false)});

// product page render
const main=document.getElementById('page');
if(main&&CATS[cur]){
  const c=CATS[cur];
  main.innerHTML=`<div class="phead">${pic(c.cover,'')}<small>Pragathi Udyog · RAK</small><h1>${c.title}</h1><p>${c.intro}</p></div>
  <nav class="chips" aria-label="Product categories">${Object.entries(CATS).map(([k,v])=>`<a href="${k}.html"${k==cur?' aria-current="page"':''}>${v.menu}</a>`).join('')}</nav>
  <div class="list">${c.items.map(([n,d,...p])=>`<article class="item rv">${pic(p,n+' – sample photo')}<div class="tx"><h3>${n}</h3><p>${d}</p><a class="btn bur block" href="${wa('Hello Pragathi Udyog, I am interested in '+n+' ('+c.title+'). Please share details.')}">${ICON.wa}Enquire on WhatsApp</a></div></article>`).join('')}</div>
  <div class="ask rv"><h2>Not sure what suits you?</h2><p>Tell us about your room and we will help you pick.</p><a class="btn rose block" href="${wa('Hello Pragathi Udyog, I need help choosing '+c.title+'.')}">${ICON.wa}Ask our team</a></div>`;
  main.querySelector('.chips [aria-current]')?.scrollIntoView({inline:'center',block:'nearest'});
}
// home tiles
const tiles=document.getElementById('tiles');
if(tiles)tiles.innerHTML=Object.entries(CATS).map(([k,c])=>`<a class="tile rv" href="${k}.html">${pic(c.cover,c.title+' – sample photo')}<div class="lbl"><h3>${c.title}</h3><span>View range →</span></div></a>`).join('');
// home: brand strip, projects, testimonials
if(tiles){
  // set is listed 6x: wider than any screen, and the -50% loop is seamless; copies hidden from screen readers
  document.getElementById('brands').innerHTML=[0,1,2,3,4,5].map(n=>`<ul${n?' aria-hidden="true"':''}>${BRANDS.map(b=>`<li>${b}</li>`).join('')}</ul>`).join('');
  document.getElementById('projs').innerHTML=PROJECTS.map(([i,t,p])=>`<figure><img src="img/${i}.jpg" alt="${t}, ${p}" loading="lazy" decoding="async"><figcaption><b>${t}</b>${p} · Sample photo</figcaption></figure>`).join('');
  document.getElementById('quotes').innerHTML=REVIEWS.map(([q,n,p])=>`<figure class="quote"><blockquote>“${q}”</blockquote><figcaption><b>${n}</b>${p}</figcaption></figure>`).join('');
}
// carousel: duplicate the set so a -50% shift loops seamlessly; no JS = plain swipe row
const car=document.querySelector('.car');
if(car&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const t=car.querySelector('.track');
  [...t.children].forEach(i=>{const d=i.cloneNode();d.alt='';d.setAttribute('aria-hidden','true');t.appendChild(d)});
  car.classList.add('run');
}

// contact (end of every page) + floating call bar
document.body.insertAdjacentHTML('beforeend',`
<section class="contact" id="contact"><div class="sec-h"><small>Contact</small><h2>Visit our showroom</h2></div>
<div class="row">${ICON.pin}<div><b>Address</b>${CONTACT.name}<br>${CONTACT.addr}</div></div>
<div class="row">${ICON.phone}<div><b>Phone</b><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a></div></div>
<div class="row">${ICON.clock}<div><b>Hours</b>${CONTACT.hours}</div></div>
<div class="acts"><a class="btn rose block" href="tel:${CONTACT.tel}">${ICON.phone}Call now</a><a class="btn ghost block" href="${wa('Hello Pragathi Udyog, I would like to enquire about your products.')}">${ICON.wa}WhatsApp us</a><a class="btn ghost block" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.map)}" rel="noopener">${ICON.pin}Get directions</a></div>
<iframe class="map" title="Map of Sikar" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.map)}&output=embed"></iframe>
<p class="fine">© ${new Date().getFullYear()} ${CONTACT.name}, Sikar · Authorised RAK Dealer<br>Demo site · placeholder photos &amp; contact details</p></section>
<div class="fab" id="fab"><a href="tel:${CONTACT.tel}">${ICON.phone}Call</a><a href="${wa('Hello Pragathi Udyog, I would like to enquire about your products.')}">${ICON.wa}WhatsApp</a></div>`);
const fab=document.getElementById('fab'),ct=document.getElementById('contact');
new IntersectionObserver(([e])=>fab.classList.toggle('hide',e.isIntersecting),{threshold:.15}).observe(ct);

// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
