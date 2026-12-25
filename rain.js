const c = document.createElement('canvas');
c.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.35';
document.body.prepend(c);
const x = c.getContext('2d');
let drops;
function resize() {
  c.width = innerWidth; c.height = innerHeight;
  drops = Array.from({ length: Math.ceil(c.width / 14) }, () => Math.random() * -50);
}
resize();
addEventListener('resize', resize);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
  x.globalCompositeOperation = 'destination-out';
  x.fillStyle = 'rgba(0,0,0,.08)';
  x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#9a9a9a';
  x.font = '14px monospace';
  drops.forEach((y, i) => {
    x.fillText(Math.random() > .5 ? '1' : '0', i * 14, y * 14);
    drops[i] = y * 14 > c.height && Math.random() > .97 ? 0 : y + 1;
  });
}, 50);
