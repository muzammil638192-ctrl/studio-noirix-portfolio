// Shared mobile menu and decorative gold artwork.
const menuButton = document.querySelector('header button');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
}
menuButton.onclick = () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

// Draw curved strands in a fixed coordinate system, scaled to the screen.
const canvas = document.querySelector('canvas');
if (canvas) new ResizeObserver(drawWaves).observe(canvas);

function drawWaves() {
  const ctx = canvas.getContext('2d');
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  ctx.scale(canvas.width / 1000, canvas.height / 700);
  const glow = ctx.createRadialGradient(690,350,0,690,350,405);
  glow.addColorStop(0,'#c9862330');
  glow.addColorStop(1,'#c9862300');
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,1000,700);

  const gold = ctx.createLinearGradient(0,0,1000,0);
  ['#c9a24b00','#c9a24b08','#ac711d99','#ffdc88','#9c641d','#ffe29b','#c99038'].forEach(
    (color,index) => gold.addColorStop(index/6,color)
  );
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = gold;
  for (let i=0; i<150; i++) {
    const t = i/149;
    ctx.beginPath();
    ctx.moveTo(0,450+170*t);
    ctx.bezierCurveTo(350,650-340*t,360,40+570*t,630,290+145*t);
    ctx.bezierCurveTo(800,450-120*t,850,610-580*t,1100,300-250*t);
    ctx.lineWidth = i%7 === 0 ? 1.1 : .65;
    ctx.globalAlpha = .22 + .37*Math.pow(t,6);
    ctx.stroke();
  }
  for (let i=0; i<85; i++) {
    const t = i/84;
    ctx.beginPath();
    ctx.moveTo(100,540-80*t);
    ctx.bezierCurveTo(600,190+550*t,600,770-690*t,1100,85+125*t);
    ctx.lineWidth = .7;
    ctx.globalAlpha = .24;
    ctx.stroke();
  }
  // Repeatable gold dust, so resizing keeps the same composition.
  let seed = 17;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  ctx.fillStyle = gold;
  for (let i=0;i<4800;i++) {
    const x = random()*1000;
    const y = 390+85*Math.sin(x/88)+(random()-random())*310;
    ctx.globalAlpha = random()*.85;
    ctx.beginPath();
    ctx.arc(x,y,random()**5*1.4+.25,0,2*Math.PI);
    ctx.fill();
  }
}
