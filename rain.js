const c = document.createElement('canvas');
c.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.5';
document.body.prepend(c);
const x = c.getContext('2d');
let drops;
function resize() {
  c.width = innerWidth; c.height = innerHeight;
  drops = Array.from({ length: Math.ceil(c.width / 16) }, () => Math.random() * -50);
}
resize();
addEventListener('resize', resize);
setInterval(() => {
  x.globalCompositeOperation = 'destination-out';   // fade old characters
  x.fillStyle = 'rgba(0,0,0,.1)';
  x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#9a9a9a';                          // rain colour
  x.font = '16px monospace';
  drops.forEach((y, i) => {
    x.fillText(Math.random() > .5 ? '1' : '0', i * 16, y * 16);
    drops[i] = y * 16 > c.height && Math.random() > .975 ? 0 : y + 1;
  });
}, 60);
