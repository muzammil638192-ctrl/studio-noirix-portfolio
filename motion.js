// Draw a rotating sculpture of gold filaments, with reduced-motion and pause controls.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const orb = document.querySelector('#orb');
if (orb) {
  document.querySelector('.intro').after(orb);
  const ctx = orb.getContext('2d');
  const pause = document.querySelector('#motion');
  let running = !reduced, visible = true, frame, last = 0, time = 0;
  let tilt = 0, target = 0;
  const tau = 2*Math.PI;
  const stars = Array.from({length:550},()=>[Math.random(),Math.random(),Math.random()]);
  const rings = Array.from({length:128},(_,i)=>{
    const angle = tau*i/128;
    return [Math.cos(angle),Math.sin(angle)];
  });
  function draw(){
    const w=orb.width, h=orb.height, r=Math.min(w,h)*.315;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#f7cd79';
    for(const [x,y,size] of stars){
      ctx.globalAlpha=size*.65;
      ctx.fillRect(x*w,(y*h+time*size*6)%h,1.8*size,1.8*size);
    }
    ctx.save();
    ctx.translate(w*.51,h*.51);
    ctx.rotate(-.62+tilt);
    ctx.globalCompositeOperation='lighter';
    ctx.lineWidth=Math.max(.7,r/360);
    // Each cross-section follows the same gently folded loop in 3D.
    for(let j=0;j<330;j++){
      const a=tau*j/330;
      const wave=2*a+time*.44;
      const radius=r*(.99+.12*Math.sin(3*a+time*.3));
      const tube=r*(.31+.14*Math.cos(3*a+time*.3));
      const x=Math.cos(a), y=Math.sin(a);
      const depth=Math.cos(wave);
      ctx.globalAlpha=.22+.4*(1+depth)/2;
      ctx.strokeStyle=j%9===0?'#ffdf95':'#be802c';
      ctx.beginPath();
      for(const [u,v] of rings){
        const d=radius+tube*u;
        ctx.lineTo(x*d,y*d*.69+r*.29*Math.sin(wave)+tube*v*.73);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha=1;
  }
  function tick(now){
    if(!running || !visible)return;
    if(now-last>=32){
      time+=Math.min(60,now-last)/1000;
      last=now;
      tilt+=(target-tilt)*.08;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    pause.textContent=running?'Ⅱ':'▶';
    pause.setAttribute('aria-label',(running?'Pause':'Play')+' background animation');
    if(running && visible)frame=requestAnimationFrame(tick);
  }
  pause.onclick=()=>{running=!running;sync()};
  orb.onpointermove=e=>target=(e.offsetX/orb.clientWidth-.5)*.6;
  orb.onpointerleave=()=>target=0;
  new ResizeObserver(()=>{
    const scale=Math.min(1.6,devicePixelRatio);
    orb.width=orb.clientWidth*scale;
    orb.height=orb.clientHeight*scale;
    draw();
  }).observe(orb);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(orb);
}

// Reveal each section once, without hiding content if motion is disabled.
if(!reduced){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.animate([{opacity:.2,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'});
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section:not(:first-child)').forEach(section=>observer.observe(section));
  document.querySelector('header .mark').animate([{transform:'rotate(-90deg) scale(.3)',opacity:0},{transform:'none',opacity:1}],800);
}
