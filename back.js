// Shared Back control. Only follow history inside this portfolio.
const guidePage = !document.body.dataset.page;
const homePage = document.body.dataset.page === 'index';
const rtl = document.documentElement.dir === 'rtl';
const bar = document.querySelector(guidePage ? 'nav' : 'header');
const backButton = document.createElement('button');
backButton.type='button';
backButton.className='back';
backButton.textContent=rtl?'→ واپس':'← Back';
bar.prepend(backButton);

function previousPage(){
  const nav=window.navigation;
  const previous=nav?.entries()[nav.currentEntry?.index-1];
  const url=nav?.currentEntry ? previous?.url : document.referrer;
  if(!url || history.length<2)return false;
  const root=new URL(guidePage?'../':'./',location.href);
  return url.startsWith(root.href);
}
function refreshBack(){
  backButton.hidden=homePage && !previousPage() && !location.hash && scrollY<80;
}
backButton.onclick=()=>{
  const menu=document.querySelector('#menu[aria-expanded="true"]');
  if(menu)return menu.click();
  if(previousPage())return history.back();
  if(guidePage)return location.assign(bar.querySelector('a').href);
  if(!homePage)return location.assign('index.html');
  history.replaceState(null,'',location.pathname+location.search);
  scrollTo(0,0);
  refreshBack();
};
refreshBack();
addEventListener('pageshow',refreshBack);
addEventListener('hashchange',refreshBack);
if(homePage)addEventListener('scroll',refreshBack,{passive:true});
