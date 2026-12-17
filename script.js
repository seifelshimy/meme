// =====================================================================
//  EDIT THE WORDS HERE
//  Every list below shows up on the site. Add, remove or rewrite lines
//  freely; keep each one inside quotes, with a comma after it.
// =====================================================================

const PASSWORD = '16_6_meme';            // shortcut: visible to anyone who opens the page source; fine for a surprise, not real security
const START_DATE = new Date(2026, 5, 16); // 16 June 2026 (months count from 0, so 5 = June)

const REASONS = [
  'Your laugh. It fixes days I thought were already ruined.',
  'Your sweetness, even when you pretend to be mad at me.',
  'How beautiful you are, in a way no photo ever gets right.',
  'You stood by me when I was at my lowest.',
  'We talk for hours and it feels like five minutes.',
  'You get jealous over me, and I secretly love it.',
  'We think through anything together, side by side.',
  'Every single part of you matters to me. All of you.',
  'Even our fights end with us choosing each other.',
  'You turn ordinary days into memories.',
  'The way my name sounds when you say it.',
  'You make me want to be better, without ever asking.',
  'Because your name is Malak, and you really are an angel.',
  'Because loving you is the easiest thing I have ever done.',
  'Your eyes when you look at me like I am your whole world.',
  'You remember the tiny things I say.',
  'You make every place feel like home.',
  'Your hugs fix things words never could.',
  'You are my best friend and my love at the same time.',
  'Because six months with you feels like a lifetime of happy.',
];

const LETTERS = [
  { label: 'you miss me', text: "Close your eyes, Meme. I'm right there, thinking about you too, probably at this exact second. Distance is only a number. You are always the first thing on my mind. Look at our photos, read our story again, and remember: every day without you is just a day I'm counting until I see you. Call me. I'll pick up." },
  { label: "you're sad", text: "Hey, my angel. Whatever happened today, it doesn't get to stay. You are stronger than this day, and you are never alone in it. I'm here to hold you, listen to you, and make you laugh until you forget why you were sad. Cry if you need to, then let me be your safe place. Nothing in this world is heavier than how much I love you." },
  { label: "you're angry at me", text: "Okay, I probably deserve it. Be angry, I'll still be right here. Even when we fight, I choose you, every single time. Let's sit and fix it together like we always do. Then you laugh, and I win. (Kidding. You win.) Just remember, even when you're mad at me, you're still my Meme and I'm still yours." },
  { label: "you can't sleep", text: "Can't sleep? Picture us a year from now, ten years from now. I'm in every one of those pictures, holding your hand. Now breathe slowly, my Meme. Close your eyes and listen to our song. Dream of us. Goodnight, my one and only." },
];

const FUTURE = [
  'Watch the sunset by the sea, your head on my shoulder',
  'Travel somewhere new, just us two, and get lost on purpose',
  'Cook a terrible dinner together and laugh at it anyway',
  'Celebrate our first full year, then every year after',
  'Clap the loudest at your graduation',
  'Build a home that feels like you',
  'Grow old next to you and still call you Meme',
  "Solve all our problems together and be each other's safe place",
  'Dance to Habibty Malak together, wherever we are',
];

const PROMISES = [
  'I promise to choose you every single day, even the hard ones.',
  'I promise to really listen when you talk to me.',
  'I promise to make you laugh when you feel like crying.',
  'I promise no fight will end without us holding hands again.',
  'I promise to stand by you the way you stood by me.',
  'I promise to always be honest with you.',
  'I promise to keep falling for you, over and over.',
  'I promise you will never have to wonder if you are loved.',
];

const QUESTIONS = [
  'Will you stay mine forever?',
  'Will you let me love you forever?',
  'Are we okay now?',
];

// =====================================================================
//  HOW THE SITE WORKS (no need to change anything below)
// =====================================================================

const $ = (id) => document.getElementById(id);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---- Moving between screens ----
function go(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
  const title = document.querySelector('#' + id + ' h1');
  if (title) { title.tabIndex = -1; title.focus({ preventScroll: true }); } // screen readers hear the new screen
  if (id === 'story') updateTimeline();
  if (id === 'finale') heartBurst();
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-go]');
  if (target) go(target.dataset.go);
});

// ---- Back button + "3 / 11" counter on every screen after the lock ----
const screens = [...document.querySelectorAll('.screen')];
screens.forEach((screen, i) => {
  if (i === 0) return; // the lock screen has none
  const bar = document.createElement('div');
  bar.className = 'topbar';
  bar.innerHTML = (i > 1 ? '<button type="button" class="back">← Back</button>' : '') +
    '<span class="step">' + (i + 1) + ' / ' + screens.length + '</span>';
  const back = bar.querySelector('.back');
  if (back) back.addEventListener('click', () => go(screens[i - 1].id));
  screen.prepend(bar);
});

// ---- 1. Lock ----
$('lock-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if ($('pw').value.trim().toLowerCase() === PASSWORD) {
    go('welcome');
  } else {
    $('pw-msg').textContent = "Wrong guess? Try again, my love. I'll wait forever.";
    $('lock-form').classList.remove('shake');
    void $('lock-form').offsetWidth; // restart the shake animation
    $('lock-form').classList.add('shake');
  }
});

// ---- 3. Story: fill the bar and tick each chapter as she scrolls ----
const timeline = document.querySelector('.timeline');
function updateTimeline() {
  if (!document.getElementById('story').classList.contains('active')) return;
  const line = window.innerHeight * 0.6; // a chapter counts as reached when it passes 60% down the screen
  const box = timeline.getBoundingClientRect();
  timeline.style.setProperty('--fill', Math.max(0, Math.min(box.height, line - box.top)) + 'px');
  timeline.querySelectorAll('li').forEach((li) => {
    li.classList.toggle('reached', li.getBoundingClientRect().top + 12 < line);
  });
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(() => { updateTimeline(); ticking = false; }); }
});
window.addEventListener('resize', updateTimeline);

// ---- 5. Endless reasons ----
let reasonIndex = 0;
function showReason() {
  $('reason-num').textContent = 'Reason #' + (reasonIndex + 1) + ' of ∞';
  $('reason-text').textContent = REASONS[reasonIndex % REASONS.length];
  const card = $('reason-card');
  card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip');
}
$('next-reason').addEventListener('click', () => { reasonIndex++; showReason(); });
showReason();

// ---- 6. Open-when letters ----
LETTERS.forEach((letter, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'env';
  b.textContent = letter.label;
  b.addEventListener('click', () => openLetter(i));
  $('env-grid').appendChild(b);
});
function openLetter(i) {
  document.querySelectorAll('.env').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  $('env-title').textContent = 'Open when ' + LETTERS[i].label;
  $('env-text').textContent = LETTERS[i].text;
  const panel = $('env-letter');
  panel.classList.remove('rise'); void panel.offsetWidth; panel.classList.add('rise');
}
openLetter(0);

// ---- 7. Things I want to do with you ----
FUTURE.forEach((text) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'item';
  b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<span class="ic" aria-hidden="true">♡</span><span></span>';
  b.lastChild.textContent = text;
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.firstChild.textContent = on ? '♥' : '♡';
  });
  $('future-list').appendChild(b);
});

// ---- 8. Promises, opened one by one ----
let promisesShown = 1;
function renderPromises() {
  const list = $('promise-list');
  list.innerHTML = '';
  PROMISES.forEach((text, i) => {
    const row = document.createElement('div');
    if (i < promisesShown) {
      row.className = 'item promise';
      row.innerHTML = '<span class="num">' + (i + 1) + '</span><span></span>';
      row.lastChild.textContent = text;
    } else {
      row.className = 'sealed';
      row.textContent = '🔒 Promise #' + (i + 1) + ', still sealed';
    }
    list.appendChild(row);
  });
  $('next-promise').hidden = promisesShown >= PROMISES.length;
}
$('next-promise').addEventListener('click', () => { promisesShown++; renderPromises(); });
renderPromises();

// ---- 10. The button she can't press: it runs away forever ----
// The only way forward is the big "I forgive you" button.
const runnerLines = [
  "Hmm, it doesn't want to be pressed.",
  'Nope, not that one 😌',
  'Try the big pink button…',
  'This button will never let you press it.',
  'Still no. Forever no.',
  'There is only one answer here, Meme.',
];
let tries = 0;
function dodge(e) {
  if (e) e.preventDefault(); // stop the press from ever counting
  const runner = $('runner');
  const box = runner.parentElement;
  const maxX = box.clientWidth - runner.offsetWidth;
  const maxY = box.clientHeight - runner.offsetHeight;
  let x, y;
  do { // pick a new random spot that is far from where it was
    x = Math.random() * maxX;
    y = Math.random() * maxY;
  } while (Math.abs(x - runner.offsetLeft) < 80 && Math.abs(y - runner.offsetTop) < 40);
  runner.style.marginLeft = '0';
  runner.style.left = x + 'px';
  runner.style.top = y + 'px';
  $('runner-msg').textContent = runnerLines[tries % runnerLines.length];
  tries++;
}
$('runner').addEventListener('mouseenter', () => dodge());
$('runner').addEventListener('pointerdown', dodge); // finger or mouse press
$('runner').addEventListener('click', dodge);       // keyboard Enter/Space

// ---- 11. Days together, anniversary countdown and the questions ----
const pad = (n) => String(n).padStart(2, '0');
function nextAnniversary(now) {
  let next = new Date(now.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());
  if (next <= now) next = new Date(now.getFullYear() + 1, START_DATE.getMonth(), START_DATE.getDate());
  return next;
}
function tick() {
  const now = new Date();
  $('days-together').textContent = Math.max(0, Math.floor((now - START_DATE) / 86400000));
  const next = nextAnniversary(now);
  const left = next - now;
  $('cd-days').textContent = Math.floor(left / 86400000);
  $('cd-hours').textContent = pad(Math.floor(left / 3600000) % 24);
  $('cd-mins').textContent = pad(Math.floor(left / 60000) % 60);
  $('cd-secs').textContent = pad(Math.floor(left / 1000) % 60);
  const years = next.getFullYear() - START_DATE.getFullYear();
  $('cd-text').textContent = 'until 16 June ' + next.getFullYear() + ', our ' + (years === 1 ? 'first' : years + ' year') + ' anniversary';
}
let timer;
function startTimer() { clearInterval(timer); timer = setInterval(tick, reduceMotion.matches ? 60000 : 1000); }
reduceMotion.addEventListener('change', startTimer);
tick(); startTimer();

QUESTIONS.forEach((q) => {
  const box = document.createElement('div');
  box.className = 'item question';
  box.innerHTML = '<p></p><div class="row"><button type="button">Yes</button><button type="button">Yes, forever</button></div>';
  box.firstChild.textContent = q;
  box.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    box.querySelector('.row').outerHTML = '<p class="yes">I knew it. I love you.</p>';
  }));
  $('question-list').appendChild(box);
});

// ---- Heart burst when she reaches the end ----
function heartBurst() {
  if (reduceMotion.matches) return;
  const colors = ['#E0263B', '#FBCFE8', '#FFFFFF', '#C2185B'];
  for (let i = 0; i < 28; i++) {
    const h = document.createElement('span');
    h.className = 'burst';
    h.textContent = '♥';
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 180;
    h.style.left = '50%'; h.style.top = '45%';
    h.style.fontSize = 16 + Math.random() * 22 + 'px';
    h.style.color = colors[i % colors.length];
    h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    h.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1700);
  }
}
