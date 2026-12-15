/* ===== عدّل البيانات من هنا ===== */
const CONFIG = {
  groom: 'مصطفى',
  bride: 'روان',
  date: '2027-01-07T17:00:00',   // تاريخ ووقت الحفل
  venue: 'جولدن جيت 2',
  music: 'assets/song.mp3',
  address: 'اضغطوا على «فتح في الخرائط» للوصول إلى المكان',
  mapUrl: 'https://maps.app.goo.gl/8As9r1Z5vDJ4vvHA6',
  cover: ["assets/groom.jpg", "assets/bride.jpg"],
  photos: ["assets/gallery-1.jpg", "assets/gallery-2.jpg", "assets/gallery-3.jpg", "assets/gallery-4.jpg", "assets/gallery-5.jpg"]
};
/* ================================= */
const $ = id => document.getElementById(id);
const d = new Date(CONFIG.date);
const ar = (o, n) => new Intl.DateTimeFormat('ar-EG-u-nu-latn', o).format(n);

document.querySelectorAll('.n1').forEach(e => e.textContent = CONFIG.groom);
document.querySelectorAll('.n2').forEach(e => e.textContent = CONFIG.bride);
$('venue').textContent = CONFIG.venue; $('venue2').textContent = CONFIG.venue;
$('addr').textContent = CONFIG.address;
$('maplink').href = CONFIG.mapUrl;

/* date */
$('dd').textContent = String(d.getDate()).padStart(2, '0');
$('wd').textContent = ar({weekday:'long'}, d);
$('mo').textContent = ar({month:'long'}, d);
$('yy').textContent = d.getFullYear();
$('tm').textContent = d.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'});
$('calTitle').textContent = ar({month:'long', year:'numeric'}, d);

/* calendar — week starts Saturday */
(function(){
  const g = $('calGrid'), days = ['س','ح','ن','ث','ر','خ','ج'];
  days.forEach(x => g.insertAdjacentHTML('beforeend', '<b>' + x + '</b>'));
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const offset = (first.getDay() + 1) % 7;
  const len = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  for (let i = 0; i < offset; i++) g.insertAdjacentHTML('beforeend', '<span></span>');
  for (let n = 1; n <= len; n++)
    g.insertAdjacentHTML('beforeend', '<span' + (n === d.getDate() ? ' class="hit"' : '') + '>' + n + '</span>');
})();

/* add to calendar (Google Calendar link) */
(function(){
  const f = x => x.toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z';
  const end = new Date(d.getTime() + 4*3600e3);
  $('gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent('خطوبة ' + CONFIG.groom + ' و' + CONFIG.bride)
    + '&dates=' + f(d) + '/' + f(end)
    + '&location=' + encodeURIComponent(CONFIG.venue + ' ' + CONFIG.address);
})();

/* countdown */
function tick(){
  let s = Math.max(0, Math.floor((d - new Date()) / 1000));
  const days = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  $('cd').textContent = days + ' يوم ' + h + ' ساعة ' + m + ' دقيقة ' + s + ' ثانية';
}
tick(); setInterval(tick, 1000);

/* gallery */
(function(){
  const gal = $('gallery'), dots = $('dots');
  const count = Math.max(CONFIG.photos.length, 5);
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div'); s.className = 'slide';
    const src = CONFIG.photos[i];
    s.innerHTML = src ? '<img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 25%">'
                      : '<div class="ph"><svg><use href="#ps"/></svg></div>';
    gal.appendChild(s);
    dots.insertAdjacentHTML('beforeend', '<i></i>');
  }
  const slides = [...gal.children], dd = [...dots.children];
  function sync(){
    const c = gal.scrollLeft + gal.clientWidth / 2;
    let best = 0, bd = 1e9;
    slides.forEach((s, i) => { const dist = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c); if (dist < bd) { bd = dist; best = i; } });
    slides.forEach((s, i) => s.classList.toggle('on', i === best));
    dd.forEach((x, i) => x.classList.toggle('on', i === best));
  }
  gal.addEventListener('scroll', () => requestAnimationFrame(sync));
  requestAnimationFrame(() => { gal.scrollLeft = slides[0].offsetLeft - (gal.clientWidth - slides[0].offsetWidth) / 2; sync(); });
  addEventListener('resize', sync);
})();

/* cover photos */
document.querySelectorAll('[data-photo]').forEach(el => {
  const src = CONFIG.cover[+el.dataset.photo];
  if (src) el.innerHTML = '<img src="' + src + '" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center 25%">';
});

/* music */
if (CONFIG.music) {
  const a = new Audio(CONFIG.music), b = $('mus'); a.loop = true; b.hidden = false;
  const set = () => { b.textContent = a.paused ? '🔈' : '🔊'; };
  a.addEventListener('play', set); a.addEventListener('pause', set);
  b.addEventListener('click', () => { a.paused ? a.play().catch(() => {}) : a.pause(); });
  const first = e => { if (e.target.closest('#mus')) return; removeEventListener('pointerdown', first); a.play().catch(() => {}); };
  addEventListener('pointerdown', first);
}

/* RSVP */
$('rsvpBtn').addEventListener('click', () => {
  $('msg').textContent = 'تم تأكيد حضورك، بانتظارك ♥';
  $('rsvpBtn').disabled = true; $('rsvpBtn').style.opacity = .6;
});
