// clock in the footer
const clock = document.getElementById('clock');
if (clock) {
  const tick = () => clock.textContent = 'LOCAL ' + new Date().toTimeString().slice(0, 8);
  tick(); setInterval(tick, 1000);
}

// hide the cover window if the image file is missing
document.querySelectorAll('.cover img').forEach(img => {
  const drop = () => img.closest('.cover').remove();
  if (img.complete && !img.naturalWidth) drop(); else img.addEventListener('error', drop);
});

const body = document.querySelector('.post-body');
if (body) {
  // contents list from the ## headings
  const toc = document.getElementById('toc');
  body.querySelectorAll('h2').forEach((h, i) => {
    h.id = h.id || 'section-' + (i + 1);
    const li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent;
    li.append(a); toc.querySelector('ol').append(li); toc.hidden = false;
  });

  // copy button on code blocks
  body.querySelectorAll('pre').forEach(pre => {
    const text = pre.innerText, b = document.createElement('button');
    b.className = 'copy'; b.textContent = 'COPY';
    b.onclick = () => navigator.clipboard.writeText(text)
      .then(() => b.textContent = 'COPIED', () => b.textContent = 'FAILED');
    pre.append(b);
  });

  // reading progress bar
  const bar = document.getElementById('progress');
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  }, { passive: true });
}
