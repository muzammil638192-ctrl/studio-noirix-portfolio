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
const $=selector=>document.querySelector(selector);
const chat=message=>wa+'?text='+encodeURIComponent('Hi Studio Noirix! '+message);
function toggleMenu(open){
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').textContent=open?'Close':'Menu';
}
$('#menu').onclick=()=>toggleMenu($('#menu').getAttribute('aria-expanded')!=='true');
$('#nav').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)});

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


if(location.hash==='#contact'){
  panel.showModal();
  history.replaceState(null,'',location.pathname);
}

// Pricing descriptions are examples of scope. Currency selects the requested quote.
if(page==='pricing'){
  const packages={
  "web": [
    "Landing page",
    "Multi-page business site",
    "Custom web platform"
  ],
  "mobile": [
    "Interactive prototype",
    "Core mobile app",
    "Connected app and admin tools"
  ],
  "software": [
    "Single workflow",
    "Team dashboard",
    "Integrated business system"
  ],
  "games": [
    "Playable prototype",
    "Single-level game",
    "Multi-level game"
  ],
  "ai": [
    "Workflow assessment",
    "One automation",
    "Connected AI workflows"
  ],
  "video": [
    "One short edit",
    "Three edited reels",
    "Campaign film and cutdowns"
  ],
  "design": [
    "One graphic",
    "Social design kit",
    "Brand identity system"
  ],
  "ads": [
    "One static ad",
    "Three ad variations",
    "Multi-format campaign"
  ],
  "ugc": [
    "One script",
    "One creator video",
    "Product video series"
  ]
};
  const service=$('#service');
  const requested=new URLSearchParams(location.search).get('service');
  if(Object.hasOwn(packages,requested))service.value=requested;
  function showPrices(){
    const currency=$('#currency').value;
    const name=service.selectedOptions[0].text;
    $('#plans').innerHTML=packages[service.value].map((scope,i)=>{
      const tier=['Starter','Professional','Premium'][i];
      const url=chat('Please quote the '+tier+' '+name+' package ('+scope+') in '+currency+'.');
      return `<article><small>${tier}</small><h3>${scope}</h3><p>Custom quote · ${currency}</p><a class="btn" href="${url}" target="_blank" rel="noopener">WhatsApp quote ↗</a></article>`;
    }).join('');
  }
  service.onchange=$('#currency').onchange=showPrices;
  showPrices();
}

// Show only actual demos, with filters for populated categories.
if(page==='work'){
  const tabs=document.querySelectorAll('[data-view]');
  function view(id){
    tabs.forEach(button=>{
      const active=button.dataset.view===id;
      button.setAttribute('aria-pressed',active);
      $('#'+button.dataset.view).hidden=!active;
    });
  }
  tabs.forEach(button=>button.onclick=()=>view(button.dataset.view));
  if(location.hash==='#demos')view('demos');
  const list=$('#live-sites');
  const demos=(window.studioDemos||[]).filter(d=>/^https?:\/\//i.test(d.url)&&d.name);
  if(!demos.length)list.textContent='No demos published yet. See Client Work for completed projects.';
  const types=[...new Set(demos.map(d=>d.category||'Websites'))];
  if(types.length>1){
    for(const type of ['All',...types]){
      const button=document.createElement('button');
      button.textContent=type;
      button.setAttribute('aria-pressed',type==='All');
      button.onclick=()=>{
        for(const item of list.children)item.hidden=type!=='All'&&item.dataset.type!==type;
        for(const option of $('#filters').children)option.setAttribute('aria-pressed',option===button);
      };
      $('#filters').append(button);
    }
  }
  for (const demo of demos) {
    if (!/^https?:\/\//i.test(demo.url)) continue;
    const card=document.createElement('a');
    card.className='live-site';
    card.href=demo.url;
    card.dataset.type=demo.category||'Websites';
    card.target='_blank';
    card.rel='noopener noreferrer';
    card.innerHTML='<small></small><h3 dir="auto"></h3><span>Live Demo ↗</span>';
    card.querySelector('small').textContent=demo.type||card.dataset.type;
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
