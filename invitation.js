const $ = (selector) => document.querySelector(selector);
const screen = $('#screen');
const scrollPane = $('.scroll');
const intro = $('.intro');
const step = $('.step');
const cover = $('.open-full');
const restart = $('.restart');
const sound = $('.sound');
const dialog = $('dialog');
let phase = 'closed';
let muted = false;
let audio, gain, chordTimer, openTimer;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.vine').forEach((vine, index) => {
  for (let i = 1; i < 18; i++) {
    const angle = Math.PI * i / 18;
    const x = 50 - 50 * Math.sin(angle);
    const y = 50 - 50 * Math.cos(angle);
    const rose = (i + index) % 7 === 0;
    const decoration = document.createElement(rose ? 'img' : 'span');
    if (rose) { decoration.src = 'decor/rose.webp'; decoration.alt = ''; }
    else {
      decoration.className = 'leaf';
      decoration.style.transform = 'translateY(-95%) rotate(' + ((i % 2 ? 26 : -72) + i * 3) + 'deg)';
    }
    decoration.style.left = x + '%';
    decoration.style.top = y + '%';
    vine.appendChild(decoration);
  }
});

function playMusic() {
  if (muted || chordTimer || !(window.AudioContext || window.webkitAudioContext)) return;
  audio ||= new (window.AudioContext || window.webkitAudioContext)();
  audio.resume().catch(() => {});
  if (!gain) { gain = audio.createGain(); gain.connect(audio.destination); }
  gain.gain.setTargetAtTime(.23, audio.currentTime, .12);
  const melody = [62,69,73,76,74,69,66,69,59,66,69,73,74,69,66,62,55,62,66,71,69,66,62,59,57,64,68,71,69,64,61,57];
  let index = 0;
  function note() {
    const tone = audio.createOscillator(), envelope = audio.createGain(), now = audio.currentTime;
    tone.type = 'sine';
    tone.frequency.value = 440 * 2 ** ((melody[index++ % melody.length] - 69) / 12);
    envelope.gain.setValueAtTime(.001, now);
    envelope.gain.exponentialRampToValueAtTime(.31, now + .04);
    envelope.gain.exponentialRampToValueAtTime(.001, now + 2);
    tone.connect(envelope); envelope.connect(gain);
    tone.start(now); tone.stop(now + 2.1);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
  }
  note(); chordTimer = setInterval(note, 550);
}
function quiet() {
  clearInterval(chordTimer); chordTimer = undefined;
  if (gain) gain.gain.setTargetAtTime(0, audio.currentTime, .06);
}
sound.onclick = () => {
  muted = !muted; sound.classList.toggle('silent', muted);
  sound.setAttribute('aria-label', muted ? 'Turn music on' : 'Mute music');
  if (muted) quiet(); else playMusic();
};
cover.onclick = () => {
  if (phase !== 'closed') return;
  phase = 'opening'; playMusic(); screen.classList.add('opened');
  cover.tabIndex = -1; restart.hidden = false;
  openTimer = setTimeout(() => { phase = 'open'; step.hidden = false; step.focus({preventScroll:true}); }, reduced ? 30 : 2350);
};
function enter() {
  if (phase !== 'open') return;
  phase = 'inside'; intro.hidden = true; scrollPane.hidden = false;
  scrollPane.scrollTop = 0; scrollPane.focus({preventScroll:true});
}
step.onclick = enter;
let startY;
intro.addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, {passive:true});
intro.addEventListener('touchend', e => { if (startY - e.changedTouches[0].clientY > 34) enter(); }, {passive:true});
intro.addEventListener('wheel', e => { if(e.deltaY > 12) enter(); }, {passive:true});
restart.onclick = () => {
  clearTimeout(openTimer); phase = 'closed'; quiet(); screen.classList.remove('opened');
  scrollPane.hidden = true; intro.hidden = false; restart.hidden = true;
  step.hidden = true; cover.tabIndex = 0; cover.focus({preventScroll:true});
};
$('.go').onclick = () => $('#garden').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});
const targetDate = Date.parse('2027-10-16T16:30:00-04:00');
const cells = ['Days','Hours','Minutes','Seconds'].map(unit => {
  const item = document.createElement('div');
  const value = document.createElement('b'), label = document.createElement('small');
  label.textContent = unit; item.append(value,label); $('.count').append(item); return value;
});
function updateCountdown() {
  const t = Math.max(0, Math.floor((targetDate-Date.now())/1000));
  [Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].forEach((n,i) => cells[i].textContent=String(n).padStart(2,'0'));
}
updateCountdown(); setInterval(updateCountdown,1000);
const form = dialog.querySelector('form'), statusLine = dialog.querySelector('[role=status]');
document.querySelectorAll('.reply').forEach(button => button.onclick = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('pearl-wedding-reply') || '{}');
    for (const field of ['attendance','meal','note']) if (saved[field]) form.elements[field].value=saved[field];
  } catch {}
  statusLine.textContent=''; dialog.showModal();
});
$('.close').onclick = () => dialog.close();
form.onsubmit = event => {
  event.preventDefault();
  try { localStorage.setItem('pearl-wedding-reply',JSON.stringify(Object.fromEntries(new FormData(form)))); statusLine.textContent='Your reply is saved on this device.'; }
  catch { statusLine.textContent='Your browser could not save this reply.'; }
};
