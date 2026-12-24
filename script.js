// Shared page templates, social profiles and service catalog.
const page = document.body.dataset.page;
const wa = 'https://wa.me/923099746808';
const profiles = [
  ['Instagram','https://www.instagram.com/studionoirix/', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.5" r=".55"/>'],
  ['Facebook','https://www.facebook.com/profile.php?id=61594988555702','<path fill="currentColor" stroke="none" d="M14 22v-9h3l.6-3.6H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2.4H7V13h3v9z"/>'],
  ['TikTok','https://www.tiktok.com/@studio.noirix','<path fill="currentColor" stroke="none" d="M13 2h3.5q.5 4.7 5 5v3.6q-3-.1-5-1.8V16a6.6 6.6 0 1 1-8-6.5v3.7a3 3 0 1 0 4.5 2.7z"/>'],
  ['YouTube','https://www.youtube.com/@StudioNoirix','<rect x="1.5" y="5" width="21" height="14" rx="4"/><path fill="currentColor" stroke="none" d="M10 8.5v7l6-3.5z"/>'],
  ['WhatsApp',wa,'<path d="M3 21l1.4-5A9.3 9.3 0 1 1 8 20z"/><path d="M8 7l2 3-1 1.5q1 2.5 3.5 3.5l1.5-1 3 1.5q-.4 3-4 1.5-5-2-6-7-.4-2 1-3z" fill="currentColor" stroke-width=".6"/>']
];
const icon = shape => `<svg viewBox="0 0 24 24" aria-hidden="true">${shape}</svg>`;
const email = 'contact.studionoirix@gmail.com';
const emailLink = `<a class="email" href="mailto:${email}">${icon('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>')}${email}</a>`;
const socials = '<div class="socials">'+profiles.filter(([,url])=>url!==wa).map(([name,url,shape]) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${icon(shape)}${name}</a>`
).join('')+'</div>';
const logo = '<a class="logo" href="index.html"><span class="mark"><img src="studio_noirix_logo.jpeg" alt=""></span>Studio Noirix</a>';
const services = [
  ['Video Editing','Videos','Cinematic cuts, color grading and sound for reels and films.','One short edit','Three edited reels','Campaign film & cutdowns','Afterglow'],
  ['Graphic Design','Designs','From a single poster to a complete visual identity.','One poster','Social design kit','Brand identity system','Forma'],
  ['Ad Creatives','Ads','Scroll-stopping product visuals with variations for testing.','One static ad','Three ad variations','Motion and static campaign','Orbit'],
  ['UGC Content','UGC','Creator-led stories, product demos and authentic reviews.','One script','One creator video','Series with multiple hooks','Morning Ritual'],
  ['Website Development','Websites','Responsive portfolios, business sites and online stores.','Landing page','Five-page site','Custom storefront','Atelier'],
  ['App Development','Apps','Mobile and web apps built around real customer journeys.','Clickable prototype','Core app features','Custom app with integrations','Pulse'],
  ['2D Game Development','Games','Playable worlds for browsers, mobile and branded campaigns.','Game prototype','Single arcade game','Multi-level game','Gold Rush']
];
const link = (url,label) => `<a class="btn" href="${url}">${label} <span>↗</span></a>`;
const chat = brief => wa+'?text='+encodeURIComponent('Hi Studio Noirix! '+brief);
const number = i => String(i+1).padStart(2,'0');
const header = `<header>${logo}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav">${['index','services','work','about','contact'].map(n=>`<a href="${n}.html" ${n===page?'aria-current="page"':''}>${n==='index'?'home':n}</a>`).join('')}<a href="#pricing">Pricing</a></nav>
<button class="btn talk" aria-haspopup="dialog">Let’s Talk <span>↗</span></button></header>`;
const hero = `<section class="hero">
<canvas id="orb" aria-hidden="true"></canvas>
<div class="intro"><div class="label">Cinematic creative studio</div>
<h1><span>We design.</span><span>We develop.</span><span><em>We create.</em></span></h1>
<p>From cinematic content to interactive digital experiences.</p>
<div class="actions">${link('#work','Explore Work')}<button id="reel"><i>▶</i> Play Showreel</button></div></div>
<div class="base"><a href="#services">Scroll to explore ↓</a><button id="motion" aria-label="Pause background animation">Ⅱ</button></div>
</section>`;
const catalog = `<section id="services"><div class="label">What we do</div><h2>Our <em>services.</em></h2>
${services.map(([title,,desc],i)=>`<a class="row" href="#pricing" data-service="${i}"><small>${number(i)}</small><h3>${title}</h3><p>${desc}</p><span>↗</span></a>`).join('')}</section>`;
const tabs = (id,labels) => `<div class="tabs" id="${id}">${labels.map((name,i)=>`<button aria-pressed="${!i}">${name}</button>`).join('')}</div>`;
const artwork = i => `<div class="art art${i}"><div class="object"></div><strong>${services[i][6]}</strong></div>`;
// Website concepts: category, sample brand, headline, palette, illustration and features.
const sites = [
  ['Portfolio','Atelier','Selected projects','#e6d8c4','M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M15 8h1',['Project gallery','Case studies','Inquiry form']],
  ['Business','North & Co.','Strategy for growth','#aac9d2','M3 21V6h10v15M13 10h8v11H2M6 10h4M6 14h4M6 18h4',['Company profile','Service pages','Lead capture']],
  ['E-commerce','Loom','The linen edit','#efb29c','M5 7h14l2 14H3z M9 10V6a3 3 0 0 1 6 0v4',['Product catalog','Shopping cart','Checkout']],
  ['Landing Page','Lift','Launch faster','#c4b7f7','M4 20L20 4M4 4h16v16',['Product pitch','Email signup','Campaign tracking']],
  ['Restaurant','Olive','Seasonal plates','#c1cc9d','M2 18h20M4 16a8 8 0 0 1 16 0M12 8V5m-2 0h4',['Digital menu','Table reservations','Location map']],
  ['Real Estate','Haven','Find your home','#d5b897','M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7',['Property listings','Search filters','Viewing requests']],
  ['Education','Forma Academy','Learn by doing','#a9d8cc','M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6M22 9v8',['Course catalog','Enrollment','Student dashboard']],
  ['Blog / News','Folio','The daily read','#e5b9ca','M3 4h18v16H3z M6 8h12M6 12h5v5H6zM14 12h4M14 16h4',['Article library','Topic search','Newsletter signup']]
];
const webIndex=services.findIndex(s=>s[1]==='Websites');
function siteArt([type,brand,title,color,path]){
  return `<div class="site-art" style="--tint:${color}"><b>${brand}</b><strong>${title}</strong>${icon('<path d="'+path+'"/>')}<span>${type} / Concept</span></div>`;
}
const siteGrid = `<div id="site-grid" hidden>${sites.map(site=>
  `<button class="site-card">${siteArt(site)}<span>${site[0]} <small>Preview ↗</small></span></button>`).join('')}</div>`;
// Client work stays separate from the fictional concept gallery and showreel.
const mdpName = 'Muscular Dystrophy Pakistan (MDP)';
const mdpLive = '<a class="btn" href="https://musculardystrophypk.org/" target="_blank" rel="noopener noreferrer">Live Demo <span>↗</span></a>';
const mdpProject = `<article id="mdp">
  <a class="mdp-cover" href="mdp-collage.png" target="_blank" rel="noopener"><img src="mdp-collage.png" loading="lazy" alt="View full MDP collage showing the homepage, muscle atlas, animated guide and patient registration"></a>
  <div class="mdp-copy">
    <small>Client project · Healthcare / NGO</small>
    <h3>${mdpName}</h3>
    <strong>Interactive Healthcare &amp; Nonprofit Platform</strong>
    <p>An interactive healthcare platform designed to raise muscular dystrophy awareness, support patients and families, and streamline nonprofit operations through digital solutions.</p>
    <details><summary>Multi-page dynamic website · 8 features</summary>
      <ul>
        <li>Interactive 3D Muscle Atlas</li><li>Animated Medical Guide</li>
        <li>Patient Registration System</li><li>Donation Management</li>
        <li>Volunteer Registration</li><li>Dynamic News &amp; Gallery</li>
        <li>Admin Dashboard</li><li>English &amp; Urdu Support</li>
      </ul>
    </details>
    ${mdpLive}
  </div>
</article>`;
const work = `<section id="work"><div class="label">Portfolio</div><h2>Selected <em>work.</em></h2>
${tabs('filters',['All',...services.map(s=>s[1])])}
${mdpProject}
<div id="live-sites"></div>
<div class="label concepts">Concept demos</div>
${siteGrid}
<div class="gallery">${services.map((s,i)=>`<button class="project" data-project="${i}">${artwork(i)}<span>${s[0]} <small>${i===6?'Play':'Preview'} ↗</small></span></button>`).join('')}</div></section>`;
const about = `<section class="about"><div><div class="label">About us</div><h2>Studio <em>Noirix.</em></h2>
<p>We bring filmmakers, designers and developers together to shape how a brand looks, sounds and feels on screen.</p>
<h3>Our process</h3><p>01　Define the brief and scope.<br>02　Review a first cut or prototype.<br>03　Refine, test and deliver.</p></div>
<img src="studio_noirix_logo.jpeg" alt="Studio Noirix — Cinematic Creative Studio"></section>`;
const pricing = `<section id="pricing"><div class="label">Project packages</div><h2>Pricing<em>.</em></h2>
${tabs('types',services.map(s=>s[1]))}
<label id="site-picker" hidden>Website type
  <select id="site-type">${sites.map(site=>`<option>${site[0]}</option>`).join('')}</select>
</label>
<div class="quote"><h3 id="category"></h3>${tabs('currency',['PKR','USD'])}</div>
<div class="plans"></div><p>Final quotes depend on scope, timeline and revisions.</p></section>`;
const clients = `<section class="clients" aria-labelledby="clients-title">
  <h2 class="label" id="clients-title">Our clients</h2>
  <div class="client-row">
    <a class="mdp-client" href="${page==='about'?'work.html':''}#mdp">
      <img src="mdp-collage.png" alt="" width="88" height="88" loading="lazy">
      <span>${mdpName}<small>View project details →</small></span>
    </a>
    ${mdpLive}
  </div>
</section>`;
const faq = `<section><div class="label">FAQs</div><h2>Common <em>questions.</em></h2>
<details><summary>How do I start a project?</summary><p>Choose a package and send your goals, references and deadline on WhatsApp.</p></details>
<details><summary>How long will delivery take?</summary><p>We agree on milestones and a delivery date after reviewing your brief.</p></details>
<details><summary>Can I combine services?</summary><p>Yes. Tell us which services you need for a custom quote.</p></details></section>`;
const contact = `<section class="contact"><div class="label">Contact Studio Noirix</div><h2>Let’s create<br><em>something extraordinary.</em></h2>
<button class="btn talk" aria-haspopup="dialog">Get in Touch <span>↗</span></button></section>`;
const pages = {index:hero+clients+catalog+work+about,services:catalog,work:work+clients,about:about+clients,contact:contact};
document.body.insertAdjacentHTML('beforeend',header+'<main>'+pages[page]+pricing+faq+(page==='contact'?'':contact)+
  '</main><footer>'+logo+'<small>© 2026 Studio Noirix</small></footer><dialog id="preview" aria-label="Concept preview"><button class="close" aria-label="Back">&#8592; Back</button><div id="demo"></div></dialog>');
if(page!=='index') document.querySelector('h2').outerHTML='<h1>'+document.querySelector('h2').innerHTML+'</h1>';

const $ = selector => document.querySelector(selector);
function toggleMenu(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').textContent=open?'Close':'Menu';
}
$('#menu').onclick=()=>toggleMenu($('#menu').getAttribute('aria-expanded')!=='true');
$('#nav').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)});

function choose(id,callback){
  const buttons=document.querySelectorAll('#'+id+' button');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
    callback(i);
  });
}
let service=0, currency='PKR';
function renderPlans(){
  const s=services[service];
  const website=service===webIndex;
  $('#site-picker').hidden=!website;
  const category=website ? $('#site-type').value+' Website' : s[0];
  const features=sites[$('#site-type').selectedIndex][5];
  const plans=website ? [features[0],features.slice(0,2).join(' + '),features.join(' + ')] : s.slice(3,6);
  $('#category').textContent=category;
  $('.plans').innerHTML=['Starter','Professional','Premium'].map((tier,i)=>
    `<article><small>${tier}</small><h3>${plans[i]}</h3><p>Custom quote · ${currency}</p>
    ${link(chat('Please quote the '+tier+' '+category+' package ('+plans[i]+') in '+currency+'.'),'Get Quote')}</article>`).join('');
}
$('#site-type').onchange=renderPlans;
choose('types',i=>{service=i;renderPlans()});
choose('currency',i=>{currency=i?'USD':'PKR';renderPlans()});
renderPlans();
document.querySelectorAll('.row').forEach((a,i)=>a.onclick=()=>$('#types').children[i].click());
choose('filters',i=>{
  $('#mdp').hidden=i!==0 && i!==webIndex+1;
  $('#live-sites').hidden=$('#mdp').hidden;
  $('#site-grid').hidden=i!==webIndex+1;
  $('.gallery').hidden=i===webIndex+1;
  document.querySelectorAll('.project').forEach((card,j)=>card.hidden=i!==0 && j!==i-1);
  $('.gallery').scrollLeft=0;
});

// Only saved public projects are shown here. The checklist stays on the local machine.
if ($('#live-sites')) {
  for (const demo of window.studioDemos || []) {
    if (!/^https?:\/\//i.test(demo.url)) continue;
    const card=document.createElement('a');
    card.className='live-site';
    card.href=demo.url;
    card.target='_blank';
    card.rel='noopener noreferrer';
    card.innerHTML='<small></small><h3 dir="auto"></h3><span>Live Demo ↗</span>';
    card.querySelector('small').textContent=demo.type;
    card.querySelector('h3').textContent=demo.name;
    if(/^[a-f0-9-]{36}$/.test(demo.preview)){
      const mockup=document.createElement('div');
      mockup.className='device-pair';
      for(const device of ['desktop','mobile']){
        const image=new Image();
        image.alt=demo.name+' '+device+' preview';
        image.loading='lazy';
        image.src='previews/'+demo.preview+'-'+device+'.jpg';
        image.onerror=()=>mockup.remove();
        mockup.append(image);
      }
      card.prepend(mockup);
    }
    $('#live-sites').append(card);
  }
}
if(location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
  $('footer').insertAdjacentHTML('afterend','<a class="guide-link" href="local-guide/index.html" target="_blank" rel="noopener" aria-label="Studio guide" title="Studio guide">···</a>');
}
document.querySelectorAll('a[href="#mdp"]').forEach(a=>a.onclick=()=>{
  $('#filters').children[webIndex+1].click();
  $('#mdp').scrollIntoView();
});

// Original concept reel and interactive demos. Clear timers whenever the viewer closes.
const dialog=$('#preview');
document.querySelectorAll('.site-card').forEach((card,index)=>card.onclick=()=>{
  const site=sites[index];
  $('#demo').innerHTML=siteArt(site)+`<div class="info"><h3>${site[0]}</h3>
    <p>${site[5].join(' · ')}</p><button class="btn">View packages ↗</button></div>`;
  $('#demo button').onclick=()=>{
    dialog.close();
    $('#site-type').selectedIndex=index;
    $('#types').children[webIndex].click();
    $('#pricing').scrollIntoView();
  };
  dialog.showModal();
});
let timer;
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.onclose=()=>{clearInterval(timer);$('#demo').replaceChildren()};
function preview(i,reel=false){
  if(i===webIndex && !reel){
    $('#filters').children[webIndex+1].click();
    $('#filters').scrollIntoView();
    return;
  }
  const s=services[i];
  $('#demo').innerHTML=`<div class="stage">${artwork(i)}</div><div class="info"><small>${reel?'Studio showreel · Motion concepts':'Concept · '+s[0]}</small><h3>${s[6]}</h3>
    <div id="controls"></div>${link(chat('I want a project like '+s[6]+'.'),'Get Similar Project')}</div>`;
  dialog.showModal();
  const controls=$('#controls');
  if(reel){
    controls.innerHTML='<button>Pause</button>';
    let playing=true;
    controls.firstChild.onclick=()=>{
      playing=!playing;
      controls.firstChild.textContent=playing?'Pause':'Resume';
      $('.stage').classList.toggle('paused',!playing);
    };
    timer=setInterval(()=>{
      if(!playing)return;
      i=(i+1)%services.length;
      $('.stage').innerHTML=artwork(i);
      $('.info h3').textContent=services[i][6];
      $('.info a').href=chat('I want a project like '+services[i][6]+'.');
    },2600);
  }else if(i===6){
    $('.stage').innerHTML='<button class="coin" aria-label="Collect gold"></button>';
    let score=0;
    controls.textContent='Catch the gold dot · Score 0';
    $('.coin').onclick=e=>{
      e.target.style.left=5+Math.random()*75+'%';
      e.target.style.top=5+Math.random()*68+'%';
      controls.textContent='Score '+ ++score;
    };
  }else if(i===1){
    controls.innerHTML='<label>Before <input type="range" value="100"> After</label>';
    $('input').oninput=e=>$('.stage .art').style.filter='saturate('+e.target.value+'%)';
  }else{
    const labels=[['Dawn','Dusk'],[],['Orbit','New drop'],['Morning Ritual','Get ready'],['Atelier','Collection'],['Pulse','Activity']][i];
    controls.innerHTML='<button>Switch view ↔</button>';
    controls.firstChild.onclick=()=>{
      const active=$('.stage').classList.toggle('alternate');
      $('.stage strong').textContent=labels[+active];
    };
  }
}
document.querySelectorAll('.project').forEach((card,i)=>card.onclick=()=>preview(i));
if($('#reel')) $('#reel').onclick=()=>preview(0,true);


// Both contact buttons open one shared panel.
document.body.insertAdjacentHTML('beforeend', `<dialog id="talk" aria-labelledby="talk-title">
  <button class="close" aria-label="Back">&#8592; Back</button>
  <div class="label">Studio Noirix</div>
  <h2 id="talk-title">Let&rsquo;s <em>talk.</em></h2>
  <a class="btn" href="${chat('I would like to start a project.')}" target="_blank" rel="noopener noreferrer">
    ${icon(profiles[4][2])} WhatsApp +92 309 9746808
  </a>
  ${emailLink}
  ${socials}
</dialog>`);
const panel=$('#talk');
document.querySelectorAll('.talk').forEach(button=>button.onclick=()=>{
  toggleMenu(false);
  panel.showModal();
});
$('#talk .close').onclick=()=>panel.close();
panel.onclick=e=>{
  if(e.target!==panel)return;
  const box=panel.getBoundingClientRect();
  if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) panel.close();
};
