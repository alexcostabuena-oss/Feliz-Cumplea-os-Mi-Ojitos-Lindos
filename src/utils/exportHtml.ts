import { DEFAULT_LETTER, GALAXY_STARS, MEMORY_NOTES } from '../data/birthdayContent';
import type { BirthdayProgress } from './storage';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Generates and downloads a standalone single-file HTML+CSS animated birthday card
 * with floating purple balloons, falling confetti, interactive galaxy of 12 stars,
 * long romantic letters, automatic music playback (with instant gesture unlock),
 * and localStorage progress saving.
 */
export function downloadStandaloneHtml(progress: BirthdayProgress): void {
  const greeting = escapeHtml(progress.customGreeting || DEFAULT_LETTER.greeting);
  const bodyParagraphs = (
    progress.customBody.trim()
      ? progress.customBody.trim().split(/\n\s*\n/)
      : DEFAULT_LETTER.body
  )
    .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br>')}</p>`)
    .join('\n          ');
  const sender = escapeHtml(progress.customSender || DEFAULT_LETTER.sender);

  const notesHtml = MEMORY_NOTES.map(
    (note) => `
      <button class="note-card" data-id="${note.id}" aria-pressed="false">
        <div class="note-inner">
          <div class="note-face note-front">
            <span class="note-num">${note.number}</span>
            <h3>${escapeHtml(note.title)}</h3>
            <span class="note-hint">${escapeHtml(note.frontHint)}</span>
          </div>
          <div class="note-face note-back">
            <p>${escapeHtml(note.message)}</p>
            <span class="note-sign">— ${escapeHtml(note.signoff)}</span>
          </div>
        </div>
      </button>`
  ).join('\n');

  const starsJson = JSON.stringify(
    GALAXY_STARS.map((s) => ({
      id: s.id,
      name: s.name,
      shortLabel: s.shortLabel,
      x: s.x,
      y: s.y,
      title: s.title,
      message: s.message,
      whisper: s.whisper,
    }))
  );

  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Feliz Cumpleaños, Mi Ojitos Lindos</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    font-family: "Plus Jakarta Sans", system-ui, sans-serif;
    background: radial-gradient(circle at 20% 10%, #4b2386 0%, #241040 48%, #130722 100%);
    color: #faf6ff;
    overflow-x: hidden;
    padding: 2rem 1.25rem 4rem;
  }
  #confetti { position: fixed; inset: 0; pointer-events: none; z-index: 2; }
  .balloons { position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 1; }
  .balloon {
    position: absolute; bottom: -180px; width: 56px; height: 70px;
    border-radius: 50% 50% 48% 48%;
    background: radial-gradient(circle at 30% 25%, #e5d2ff, var(--c, #7b46d9) 65%, #3d1d78);
    opacity: 0.85; animation: rise var(--dur, 18s) linear var(--del, 0s) infinite;
    box-shadow: inset -6px -10px 16px rgba(24,12,41,0.35);
  }
  .balloon::after { content: ""; position: absolute; left: 50%; top: 100%; width: 1px; height: 72px; background: rgba(235, 220, 255, 0.45); }
  @keyframes rise {
    0% { transform: translateY(0) translateX(0) rotate(-3deg); opacity: 0; }
    10% { opacity: 0.88; }
    50% { transform: translateY(-60vh) translateX(22px) rotate(3deg); }
    90% { opacity: 0.8; }
    100% { transform: translateY(-130vh) translateX(-18px) rotate(-2deg); opacity: 0; }
  }
  @keyframes dance {
    0%,100% { transform: translateY(0) rotate(-3deg); }
    50% { transform: translateY(-12px) rotate(3deg); }
  }
  .wrap { position: relative; z-index: 5; max-width: 980px; margin: 0 auto; text-align: center; }
  .hero { padding: 3rem 0 2.5rem; }
  .snoopy-svg { width: 130px; height: 130px; margin: 0 auto 1rem; display: block; animation: dance 3.6s ease-in-out infinite; }
  h1 {
    font-family: "Playfair Display", Georgia, serif;
    font-size: clamp(2.4rem, 6vw, 4.4rem);
    line-height: 1.08; margin-bottom: 1rem;
    background: linear-gradient(120deg, #fff 0%, #eadcff 40%, #f5d487 80%, #fff 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .subtitle { max-width: 600px; margin: 0 auto 1.6rem; color: #e4d5fb; line-height: 1.65; }
  .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.25rem; }
  button.btn {
    border: 1px solid rgba(255,255,255,0.22);
    background: linear-gradient(135deg, #915ee8, #6d28d9);
    color: #fff; padding: 0.75rem 1.4rem; border-radius: 14px;
    font-weight: 600; cursor: pointer; font-size: 0.92rem;
  }
  button.btn.secondary { background: rgba(255,255,255,0.08); }
  .progress-line { font-size: 0.85rem; color: #f5d487; margin-bottom: 2.5rem; }
  .box {
    max-width: 780px; margin: 0 auto 3rem;
    background: linear-gradient(180deg, rgba(61,30,108,0.88), rgba(34,14,64,0.92));
    border: 1px solid rgba(216,194,255,0.25); border-radius: 24px; padding: 2rem;
  }
  .letter {
    margin-top: 1.5rem; background: #faf6fe; color: #27153f;
    border-radius: 18px; padding: 2rem; text-align: left; line-height: 1.75; display: none;
  }
  .letter.open { display: block; }
  .letter h2 { font-family: "Playfair Display", Georgia, serif; color: #4c238f; margin-bottom: 0.9rem; font-size: 1.9rem; }
  .letter p { margin-bottom: 0.95rem; }
  .letter .sign { margin-top: 1.25rem; font-style: italic; color: #5b2ea6; }
  .notes-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin: 2rem 0 3.2rem; }
  .note-card { background: none; border: none; perspective: 1000px; height: 280px; cursor: pointer; text-align: left; }
  .note-inner { position: relative; width: 100%; height: 100%; transition: transform 0.65s ease; transform-style: preserve-3d; }
  .note-card.open .note-inner { transform: rotateY(180deg); }
  .note-face { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 20px; padding: 1.3rem; display: flex; flex-direction: column; justify-content: space-between; overflow-y: auto; }
  .note-front { background: linear-gradient(155deg, rgba(114,68,200,0.52), rgba(45,20,86,0.95)); border: 1px solid rgba(220,196,255,0.28); color: #fff; }
  .note-front h3 { font-family: "Playfair Display", Georgia, serif; font-size: 1.4rem; }
  .note-back { transform: rotateY(180deg); background: #f7f1fd; color: #2b1747; font-size: 0.88rem; line-height: 1.55; }
  .note-sign { font-size: 0.8rem; color: #6d3ec7; font-style: italic; margin-top: 0.75rem; }
  .galaxy {
    position: relative; height: 380px; border-radius: 24px; overflow: hidden;
    background: radial-gradient(circle at 30% 25%, #3d1870, #17082d 55%, #0b0318);
    border: 1px solid rgba(220,196,255,0.28); margin-top: 1.5rem;
  }
  .star-btn {
    position: absolute; transform: translate(-50%, -50%);
    background: none; border: none; color: #fde7a3; font-size: 1.45rem;
    cursor: pointer; text-shadow: 0 0 14px rgba(250,214,117,0.95); transition: transform 0.2s;
  }
  .star-btn:hover { transform: translate(-50%, -50%) scale(1.35); }
  .star-reader {
    margin-top: 1rem; background: rgba(25,10,48,0.9); border: 1px solid rgba(220,196,255,0.22);
    border-radius: 20px; padding: 1.5rem; text-align: left;
  }
  .star-reader h3 { font-family: "Playfair Display", Georgia, serif; color: #fde7a3; font-size: 1.45rem; margin-bottom: 0.5rem; }
  .star-reader p { color: #ebdfff; line-height: 1.65; }
  .wish-box textarea {
    width: 100%; min-height: 95px; border-radius: 14px; border: 1px solid rgba(216,194,255,0.3);
    background: rgba(20,8,34,0.68); color: #fff; padding: 0.9rem; margin: 1rem 0; font-family: inherit;
  }
</style>
</head>
<body>
<canvas id="confetti"></canvas>
<div class="balloons">
  <div class="balloon" style="left:6%;--dur:17s;--del:0s;--c:#7e43db;"></div>
  <div class="balloon" style="left:18%;--dur:21s;--del:3s;--c:#a672f2;"></div>
  <div class="balloon" style="left:34%;--dur:19s;--del:6s;--c:#652dc4;"></div>
  <div class="balloon" style="left:62%;--dur:18s;--del:1s;--c:#9c63ee;"></div>
  <div class="balloon" style="left:78%;--dur:22s;--del:4s;--c:#793ad4;"></div>
  <div class="balloon" style="left:90%;--dur:16s;--del:7s;--c:#b78af6;"></div>
</div>

<main class="wrap">
  <section class="hero">
    <svg class="snoopy-svg" viewBox="0 0 120 120" aria-label="Perrito blanco estilo Snoopy">
      <ellipse cx="60" cy="68" rx="28" ry="24" fill="#fff"/>
      <ellipse cx="34" cy="62" rx="11" ry="22" transform="rotate(14 34 62)" fill="#1c1329"/>
      <ellipse cx="86" cy="62" rx="11" ry="22" transform="rotate(-14 86 62)" fill="#1c1329"/>
      <circle cx="52" cy="60" r="3" fill="#1c1329"/>
      <circle cx="68" cy="60" r="3" fill="#1c1329"/>
      <ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#1c1329"/>
      <path d="M51 79 Q60 85 69 79" stroke="#1c1329" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <polygon points="44,44 60,12 76,44" fill="#9c63ee"/>
      <circle cx="60" cy="12" r="5" fill="#f5d487"/>
    </svg>
    <h1>Feliz Cumpleaños, Mi Ojitos Lindos</h1>
    <p class="subtitle">Globo morado, lluvia de confeti, música romántica automática y una galaxia con 12 mensajes de amor guardados para siempre.</p>
    <div class="actions">
      <button class="btn" id="toggleMusic">Pausar / Reproducir música</button>
      <button class="btn secondary" id="burstBtn">Lanzar confeti</button>
    </div>
    <p class="progress-line" id="progressLine">Cargando tu progreso...</p>
  </section>

  <section class="box">
    <button class="btn" id="openLetterBtn">Abrir tu tarjeta especial</button>
    <article class="letter" id="letterCard">
      <h2>${greeting}</h2>
      ${bodyParagraphs}
      <p class="sign">${escapeHtml(DEFAULT_LETTER.closing)}<br><strong>${sender}</strong></p>
    </article>
  </section>

  <section>
    <h2 style="font-family:'Playfair Display',Georgia,serif;font-size:2rem;margin-bottom:0.5rem;">Cinco cartas llenas de amor</h2>
    <p style="color:#d6c0f8;margin-bottom:1.25rem;">Toca cada recuadro para leerla completa.</p>
    <div class="notes-grid">${notesHtml}</div>
  </section>

  <section class="box">
    <h2 style="font-family:'Playfair Display',Georgia,serif;font-size:2rem;">Galaxia de nuestro amor</h2>
    <p style="color:#d6c0f8;margin-top:0.5rem;">Toca cualquier estrella para leer un mensaje distinto.</p>
    <div class="galaxy" id="galaxyMap"></div>
    <div class="star-reader" id="starReader">
      <h3 id="starTitle"></h3>
      <p id="starMsg"></p>
      <p id="starWhisper" style="color:#f5d487;font-style:italic;margin-top:0.65rem;"></p>
    </div>
  </section>

  <section class="box wish-box">
    <h2 style="font-family:'Playfair Display',Georgia,serif;font-size:1.7rem;">Tu deseo de cumpleaños</h2>
    <textarea id="wishInput" placeholder="Escribe aquí tu deseo o un mensajito..."></textarea>
    <button class="btn" id="saveWishBtn">Guardar mi deseo</button>
    <p id="wishStatus" style="margin-top:0.75rem;font-size:0.85rem;color:#f5d487;"></p>
  </section>
</main>

<script>
(function(){
  const STARS = ${starsJson};
  const KEY = 'ojitos_lindos_standalone_v2';
  const state = Object.assign({ visits: 0, opened: false, notes: [], stars: [], wish: '' }, JSON.parse(localStorage.getItem(KEY) || '{}'));
  state.visits += 1;
  const persist = () => { localStorage.setItem(KEY, JSON.stringify(state)); updateLine(); };
  const updateLine = () => {
    document.getElementById('progressLine').textContent =
      'Visita #' + state.visits + ' · ' + state.notes.length + '/5 cartas · ' + state.stars.length + '/12 estrellas · Progreso guardado';
  };
  const letter = document.getElementById('letterCard');
  const openBtn = document.getElementById('openLetterBtn');
  if (state.opened) { letter.classList.add('open'); openBtn.textContent = 'Cerrar tarjeta'; }
  openBtn.onclick = () => {
    state.opened = !state.opened;
    letter.classList.toggle('open', state.opened);
    openBtn.textContent = state.opened ? 'Cerrar tarjeta' : 'Abrir tu tarjeta especial';
    if (state.opened) launchBurst(90);
    persist();
  };
  document.querySelectorAll('.note-card').forEach(card => {
    const id = card.dataset.id;
    if (state.notes.includes(id)) { card.classList.add('open'); card.setAttribute('aria-pressed','true'); }
    card.onclick = () => {
      const open = card.classList.toggle('open');
      card.setAttribute('aria-pressed', String(open));
      if (open && !state.notes.includes(id)) { state.notes.push(id); launchBurst(40); }
      persist();
    };
  });
  const galaxyMap = document.getElementById('galaxyMap');
  const showStar = (s) => {
    document.getElementById('starTitle').textContent = s.name + ' · ' + s.title;
    document.getElementById('starMsg').textContent = s.message;
    document.getElementById('starWhisper').textContent = s.whisper;
  };
  STARS.forEach((s) => {
    const btn = document.createElement('button');
    btn.className = 'star-btn';
    btn.style.left = s.x + '%';
    btn.style.top = s.y + '%';
    btn.textContent = '✦';
    btn.title = s.name;
    btn.onclick = () => {
      if (!state.stars.includes(s.id)) { state.stars.push(s.id); launchBurst(34); }
      showStar(s); persist();
    };
    galaxyMap.appendChild(btn);
  });
  showStar(STARS[5] || STARS[0]);

  const wishInput = document.getElementById('wishInput');
  wishInput.value = state.wish || '';
  document.getElementById('saveWishBtn').onclick = () => {
    state.wish = wishInput.value.trim(); persist();
    document.getElementById('wishStatus').textContent = state.wish ? 'Deseo guardado con amor.' : '';
    launchBurst(70);
  };
  persist();

  // Confetti canvas + instant welcome burst
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  const colors = ['#c4a1ff','#9c63ee','#7e3af2','#e9dcff','#f5d487','#ffffff'];
  let W, H;
  const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
  resize(); window.addEventListener('resize', resize);
  const pieces = Array.from({length: 62}, () => ({ x: Math.random()*W, y: Math.random()*H, r: 3+Math.random()*5, vy: 0.7+Math.random()*1.4, vx: (Math.random()-0.5)*0.8, a: Math.random()*Math.PI*2, c: colors[Math.floor(Math.random()*colors.length)] }));
  const bursts = [];
  function launchBurst(n){
    for(let i=0;i<n;i++) bursts.push({ x: W/2, y: H*0.36, vx: (Math.random()-0.5)*12, vy: -5-Math.random()*9, g: 0.22, r: 4+Math.random()*4, life: 1, c: colors[i%colors.length] });
  }
  setTimeout(() => launchBurst(120), 150);
  document.getElementById('burstBtn').onclick = () => launchBurst(100);
  function tick(){
    ctx.clearRect(0,0,W,H);
    pieces.forEach(p=>{ p.y+=p.vy; p.x+=p.vx+Math.sin(p.a)*0.3; p.a+=0.02; if(p.y>H+10){p.y=-10;p.x=Math.random()*W;} ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a); ctx.fillStyle=p.c; ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r); ctx.restore(); });
    for(let i=bursts.length-1;i>=0;i--){ const b=bursts[i]; b.vy+=b.g; b.x+=b.vx; b.y+=b.vy; b.life-=0.011; if(b.life<=0){bursts.splice(i,1);continue;} ctx.globalAlpha=b.life; ctx.fillStyle=b.c; ctx.beginPath(); ctx.arc(b.x,b.y,b.r,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; }
    requestAnimationFrame(tick);
  }
  tick();

  // Gentle auto-play music box Happy Birthday (auto-unlocks on first touch if browser restricts autoplay)
  let ac, timer, playing = false, userPaused = false, idx = 0;
  const seq = [[60,0.4],[60,0.25],[62,0.65],[60,0.65],[65,0.65],[64,1.15],[60,0.4],[60,0.25],[62,0.65],[60,0.65],[67,0.65],[65,1.15],[60,0.4],[60,0.25],[72,0.65],[69,0.65],[65,0.65],[64,0.65],[62,1.0],[70,0.4],[70,0.25],[69,0.65],[65,0.65],[67,0.65],[65,1.7]];
  const playStep = () => {
    if(!playing) return;
    const [note, dur] = seq[idx % seq.length];
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = 'sine'; osc.frequency.value = 440 * Math.pow(2,(note-69)/12);
    g.gain.setValueAtTime(0.0001, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.14, ac.currentTime + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur * 1.8);
    osc.connect(g); g.connect(ac.destination); osc.start(); osc.stop(ac.currentTime + dur * 1.9);
    idx++; timer = setTimeout(playStep, dur * 1000);
  };
  const startAudio = () => {
    if(!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if(ac.state==='suspended') ac.resume();
    if(!playing){ playing = true; playStep(); }
    document.getElementById('toggleMusic').textContent = ac.state==='running' ? 'Pausar música' : 'Activar música';
  };
  try { startAudio(); } catch(e) {}
  window.addEventListener('pointerdown', () => { if(!userPaused) startAudio(); }, { once: true });
  document.getElementById('toggleMusic').onclick = () => {
    if(playing && ac && ac.state==='running'){ userPaused = true; playing = false; clearTimeout(timer); document.getElementById('toggleMusic').textContent = 'Reproducir música'; }
    else { userPaused = false; startAudio(); }
  };
})();
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'feliz-cumpleanos-mi-ojitos-lindos.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
