// === FLOATING BACKGROUND ===
const floatBg = document.getElementById('floatBg');
const floatItems = ['🐱', '🐾', '✨', '🐈', '😺', '🐾', '💫'];
for (let i = 0; i < 22; i++) {
  const el = document.createElement('div');
  el.className = 'floater';
  el.textContent = floatItems[Math.floor(Math.random() * floatItems.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (1.2 + Math.random() * 1.6) + 'rem';
  el.style.animationDuration = (5 + Math.random() * 9) + 's';
  el.style.animationDelay = (Math.random() * 10) + 's';
  floatBg.appendChild(el);
}

// === AUDIO - autoplay on load, fallback ke first interaction ===
const bgAudio = document.getElementById('bgAudio');
const audioBtn = document.getElementById('audioBtn');
bgAudio.volume = 0.5;

function startMusic() {
  bgAudio.play().then(() => {
    audioBtn.textContent = '🔊';
  }).catch(() => { });
  document.removeEventListener('click', startMusic);
  document.removeEventListener('touchstart', startMusic);
}

// Coba autoplay langsung saat halaman load
bgAudio.play().then(() => {
  audioBtn.textContent = '🔊';
}).catch(() => {
  // Browser blokir autoplay → tunggu interaksi pertama
  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);
});

audioBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (bgAudio.paused) { bgAudio.play(); audioBtn.textContent = '🔊'; }
  else { bgAudio.pause(); audioBtn.textContent = '🔇'; }
});



// === RANDOM CAT GIF ===
let currentGifUrl = '';
let preloadedUrl = '';    // GIF yg sudah di-preload untuk ganti berikutnya

// Preload satu GIF di background tanpa menampilkan
function preloadNextGif() {
  const url = `https://cataas.com/cat/gif?_=${Date.now()}`;
  const tmp = new Image();
  tmp.onload = () => { preloadedUrl = url; };
  tmp.onerror = () => { preloadedUrl = ''; };
  tmp.src = url;
}

// Tampilkan spinner di dalam gif-wrap
function showGifSpinner() {
  const wrap = document.getElementById('gifWrap');
  let spinner = document.getElementById('gifSpinner');
  if (!spinner) {
    spinner = document.createElement('div');
    spinner.id = 'gifSpinner';
    spinner.innerHTML = '🐾';
    spinner.style.cssText = `
      position:absolute; inset:0; display:flex; align-items:center;
      justify-content:center; font-size:2.5rem;
      animation: wiggle 0.6s infinite;
      background: rgba(209,250,229,0.7); border-radius:50%; z-index:2;
    `;
    wrap.style.position = 'relative';
    wrap.appendChild(spinner);
  }
  spinner.style.display = 'flex';
}

function hideGifSpinner() {
  const s = document.getElementById('gifSpinner');
  if (s) s.style.display = 'none';
}

function loadRandomCatGif() {
  const gifImg = document.getElementById('gifImg');
  const placeholder = document.getElementById('gifPlaceholder');

  // Pakai URL preloaded kalau ada, kalau tidak fetch baru
  const url = preloadedUrl || `https://cataas.com/cat/gif?_=${Date.now()}`;
  preloadedUrl = ''; // reset
  currentGifUrl = url;

  // Tampilkan spinner selama loading
  showGifSpinner();
  gifImg.style.transition = 'opacity 0.35s';
  gifImg.style.opacity = '0';

  const tmp = new Image();
  tmp.onload = () => {
    gifImg.src = url;
    gifImg.style.display = 'block';
    gifImg.style.opacity = '1';
    if (placeholder) placeholder.style.display = 'none';
    hideGifSpinner();
    // Langsung preload GIF berikutnya di background
    preloadNextGif();
  };
  tmp.onerror = () => {
    gifImg.src = `https://cataas.com/cat?_=${Date.now()}`;
    gifImg.style.display = 'block';
    gifImg.style.opacity = '1';
    if (placeholder) placeholder.style.display = 'none';
    hideGifSpinner();
    preloadNextGif();
  };
  tmp.src = url;
}

// Load GIF pertama + langsung preload berikutnya
loadRandomCatGif();


// === BUTTON LOGIC ===
const phases = [
  { text: "anak rakunkuu... ", fs: 1.05, pad: '12px 20px', yesTxt: "Iyadeh dimaapkeun", noFs: 0.9, noPad: '11px 18px' },
  { text: "Kalau kamu pencet iya, aku traktir doa terbaik ", fs: 1.2, pad: '14px 24px', yesTxt: "pls pls pls", noFs: 0.85, noPad: '10px 16px' },
  { text: "KAGET GA? AWKWKWKWK", fs: 1.4, pad: '15px 28px', yesTxt: "Jantungku turun ke usus alus, nad", noFs: 0.82, noPad: '9px 15px' },
  { text: "Senyum dongg", fs: 1.6, pad: '16px 32px', yesTxt: "memaafkan adalah sifat rasul", noFs: 0.80, noPad: '9px 14px' },
  { text: "Jarvis tolong tambahkan dia ke daftar santet ", fs: 1.85, pad: '18px 36px', yesTxt: "klo bisa klik aku kasi 1M cash", noFs: 0.78, noPad: '8px 14px' },
  { text: "Ini tombol iya udah siap disponsori NASA saking besarnya ", fs: 2.1, pad: '20px 42px', yesTxt: "oke fine", noFs: 0.76, noPad: '8px 13px' },
  { text: "sesungguhnya setiap yg bernyawa akan merasakan mbg", fs: 2.4, pad: '22px 48px', yesTxt: "alamak sedapnyoo!! ", noFs: 0.74, noPad: '7px 12px' },
  { text: "Udah segede gaban tuh tombolnya, masa kalah sama gengsi ", fs: 2.7, pad: '24px 54px', yesTxt: "gbisa dipencet, nad!!", noFs: 0.72, noPad: '7px 12px' },
  { text: "Oke ini serius tapi nggak serius ", fs: 3.0, pad: '26px 60px', yesTxt: "klik demi kemanusiaan", noFs: 0.70, noPad: '7px 11px' },
  { text: "BERHENTI MENGEJAR YG TIDAK PASTI, PENCET YANG IJO AJA ", fs: 3.4, pad: '30px 68px', yesTxt: "PENCET INI DONG JANGAN YANG ITU", noFs: 0.70, noPad: '7px 11px' },
];

const REQUIRED_NO = 10;
let noCount = 0;
let yesAttemptCount = 0
const yesTooEarlyMsgs = [
  'Coba klik "No" dulu dong!',
  'Eh eh eh',
  'Sabaaar...',
  'Kamu curang deh! Habisin klik "Ga mau" nya dulu',
  'Nggak bisaaaa~ masih harus klik "Ga mau" beberapa kali lagi',
  'Udah tau belum boleh masih dicoba juga... nakalll',
  'Tombol itu dikunci keras banget, percuma diklik terus',
  'WLEEE',
  'Gigih amat sih kamu...',
  'Oke aku tau kamu mau maafin, tapi selesaiin dulu dong',
];
let isRunning = false;
const btnYes = document.getElementById('btnYes');
const btnNo = document.getElementById('btnNo');
const phaseText = document.getElementById('phaseText');

function handleNo() {
  if (noCount >= REQUIRED_NO) {
    startRunningAway();
    return;
  }
  noCount++;
  const phase = phases[noCount - 1];
  phaseText.textContent = phase.text;

  // Ganti GIF setiap 2 klik (hemat bandwidth, preload sudah siap)
  if (noCount % 2 === 0) {
    loadRandomCatGif();
  }

  const remaining = REQUIRED_NO - noCount;
  const lockHint = document.getElementById('lockHint');
  if (remaining > 0 && btnYes.classList.contains('locked')) {
    const msgs = [
      `🔒 Oke, sisa ${remaining}x lagi klik "Ga mau" ya...`,
      `🔒 Masih ${remaining}x lagi nih... terusin `,
      `🔒 Dikit lagi! Sisa ${remaining}x `,
      `🔒 Hampir... ${remaining}x lagi yuk `,
      `🔒 Tinggal ${remaining}x lagi!! Semangat~ `,
      `🔒 ${remaining}x lagi nih, hampir selesai `,
      `🔒 Ayo! Sisa ${remaining}x lagi`,
      `🔒 Hampir sampai! ${remaining}x lagi `,
      `🔒 1 lagi!! Pencet "Ga mau" sekali lagi `,
    ];
    lockHint.textContent = msgs[Math.min(noCount - 1, msgs.length - 1)];
  }

  // Grow YES button, shrink NO button
  btnYes.style.fontSize = phase.fs + 'rem';
  btnYes.style.padding = phase.pad;
  btnYes.style.boxShadow = `0 ${8 + noCount * 3}px ${24 + noCount * 6}px rgba(124,58,237,0.5)`;
  btnYes.textContent = phase.yesTxt;

  btnNo.style.fontSize = phase.noFs + 'rem';
  btnNo.style.padding = phase.noPad;
  btnNo.style.opacity = String(Math.max(0.35, 1 - noCount * 0.08));
  if (phase.noBg) btnNo.style.background = phase.noBg;
  else btnNo.style.background = '';

  // SLIDE IMAGE on 7th click
  if (noCount === 7) {
    triggerSlideImage();
  }

  // JUMPSCARE on 3rd click
  if (noCount === 3) {
    triggerJumpscare();
  }

  if (noCount >= REQUIRED_NO) {
    startRunningAway();

    // Unlock tombol "Iya"
    btnYes.classList.remove('locked');
    btnYes.disabled = false;
    btnYes.style.opacity = '1';

    lockHint.textContent = 'Oke deh, tombol udah kebuka. Pencet sekarang!! ';
    lockHint.style.color = '#3aed64ff';
  }
}

function triggerSlideImage() {
  const DURATION = 12000; // 12 detik lewat
  const startTime = performance.now();

  // Disable tombol selama slide berlangsung
  btnYes.disabled = true;
  btnNo.disabled = true;
  btnYes.style.pointerEvents = 'none';
  btnNo.style.pointerEvents = 'none';
  btnYes.style.opacity = '0.4';
  btnNo.style.opacity = '0.4';

  // Flash ungu
  const flash = document.createElement('div');
  flash.className = 'slide-flash';
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), DURATION);

  // Gambar
  const img = document.createElement('img');
  img.className = 'slide-cat';
  img.style.animation = 'none';
  img.src = 'mbg.gif';
  img.alt = 'goyang bang!';
  document.body.appendChild(img);

  // === AUDIO SLIDE ===
  const slideAudio = document.getElementById('slideAudio');
  const bg = document.getElementById('bgAudio');
  const origVol = bg ? bg.volume : 0.5;
  if (bg) bg.pause(); // matiin bg music saat slide
  if (slideAudio) {
    slideAudio.currentTime = 0;
    slideAudio.volume = 1.0;
    const playPromise = slideAudio.play();
    if (playPromise) playPromise.catch(() => { });
  }

  // === RANDOM ZIGZAG via requestAnimationFrame ===
  let currentY = window.innerHeight / 2;
  let targetY = window.innerHeight / 2;
  let nextTargetTime = 0;
  let lastY = currentY;

  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / DURATION, 1);

    // X: kiri → kanan
    const x = -200 + progress * (window.innerWidth + 400);

    // Ganti target Y acak setiap 600-900ms
    if (now > nextTargetTime) {
      const minY = 60;
      const maxY = window.innerHeight - 230;
      targetY = minY + Math.random() * (maxY - minY);
      nextTargetTime = now + 600 + Math.random() * 300;
    }
    // Lerp ke target Y
    lastY = currentY;
    currentY += (targetY - currentY) * 0.05;

    // Flip vertikal sesuai arah Y: naik = flip, turun = normal
    const movingUp = currentY < lastY;
    const flipY = movingUp ? 'scaleY(-1)' : 'scaleY(1)';

    // Scale pop in/out
    let scale = 1;
    if (progress < 0.06) scale = progress / 0.06;
    else if (progress > 0.92) scale = (1 - progress) / 0.08;

    // Opacity
    const opacity = progress < 0.05 ? progress / 0.05 :
      progress > 0.93 ? (1 - progress) / 0.07 : 1;

    img.style.transform = `translateX(${x}px) translateY(${currentY}px) ${flipY} scale(${scale})`;
    img.style.opacity = opacity;
    img.style.top = '0';
    img.style.left = '0';

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      img.remove();
      if (slideAudio) { slideAudio.pause(); slideAudio.currentTime = 0; }
      if (bg) { bg.volume = origVol; bg.play().catch(() => { }); }
      // Re-enable No tombol — Yes hanya jika memang sudah tidak locked
      btnNo.disabled = false;
      btnNo.style.pointerEvents = '';
      btnNo.style.opacity = '1';
      if (!btnYes.classList.contains('locked')) {
        btnYes.disabled = false;
        btnYes.style.pointerEvents = '';
        btnYes.style.opacity = '';
      } else {
        // Yes masih locked, kembalikan opacity locked
        btnYes.disabled = false; // tetap bisa diklik (tapi terkunci oleh class)
        btnYes.style.pointerEvents = '';
        btnYes.style.opacity = '0.7';
      }
    }
  }

  requestAnimationFrame(animate);

}

function triggerJumpscare() {
  const overlay = document.getElementById('horrorOverlay');
  const jumpAudio = document.getElementById('jumpAudio');

  // Kecilkan dulu musik background
  const bg = document.getElementById('bgAudio');
  const origVol = bg ? bg.volume : 0.5;
  if (bg) bg.volume = 0.04;

  // Reset & siapkan audio
  jumpAudio.volume = 1.0;
  jumpAudio.currentTime = 0;

  // Play audio lalu langsung muncul overlay di frame yang sama
  const showOverlay = () => {
    overlay.classList.add('show');
    document.body.classList.add('jumpscare-shake');
    setTimeout(() => document.body.classList.remove('jumpscare-shake'), 600);
    setTimeout(() => {
      overlay.classList.remove('show');
      if (bg) bg.volume = origVol;
    }, 2800);
  };

  // Coba play audio; apapun hasilnya overlay tetap muncul
  try {
    const playPromise = jumpAudio.play();
    if (playPromise !== undefined) {
      // Jika browser butuh promise, tunggu resolved lalu langsung show
      playPromise.then(showOverlay).catch(() => showOverlay());
    } else {
      showOverlay();
    }
  } catch (e) {
    showOverlay();
  }
}


function startRunningAway() {
  if (isRunning) return;
  isRunning = true;
  const rect = btnNo.getBoundingClientRect();
  btnNo.style.fontSize = '1rem';
  btnNo.style.padding = '14px 28px';
  btnNo.style.opacity = '0.9';
  // Ubah warna ke abu-abu persis seperti tombol locked
  btnNo.style.background = 'linear-gradient(135deg, #d1d5db, #9ca3af)';
  btnNo.style.color = '#ffffff';
  btnNo.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  btnNo.textContent = 'Ga mau';
  btnNo.classList.add('running');
  btnNo.style.left = rect.left + 'px';
  btnNo.style.top = rect.top + 'px';
  setTimeout(moveNoButton, 50);
}

function getRandomPos() {
  const m = 70;
  return {
    x: m + Math.random() * (window.innerWidth - m * 2),
    y: m + Math.random() * (window.innerHeight - m * 2),
  };
}

function moveNoButton() {
  if (!isRunning) return;
  const pos = getRandomPos();
  btnNo.style.left = pos.x + 'px';
  btnNo.style.top = pos.y + 'px';
}

btnNo.addEventListener('mouseover', () => { if (isRunning) moveNoButton(); });
btnNo.addEventListener('touchstart', e => { if (isRunning) { e.preventDefault(); moveNoButton(); } });

function handleYes() {
  if (btnYes.classList.contains('locked')) {
    const lockHint = document.getElementById('lockHint');
    const msg = yesTooEarlyMsgs[Math.min(yesAttemptCount, yesTooEarlyMsgs.length - 1)];
    yesAttemptCount++;
    lockHint.textContent = '⚠️ ' + msg;
    lockHint.style.color = '#ef4444';
    lockHint.style.animation = 'none';
    lockHint.offsetHeight;
    lockHint.style.animation = 'hintBounce 0.5s ease';
    return;
  }
  isRunning = false;
  launchConfetti();
  // Tampilkan GIF kucing terakhir di success screen
  if (currentGifUrl) {
    document.getElementById('successGif').innerHTML =
      `<img src="happy.gif" style="width:100%;height:100%;object-fit:cover;">`;
  }
  document.getElementById('successScreen').classList.add('show');
}

function launchConfetti() {
  const colors = ['#a78bfa', '#fbbf24', '#34d399', '#f472b6', '#60a5fa', '#fb923c'];
  const shapes = ['🐾', '✨', '🐱', '🌟'];
  for (let i = 0; i < 90; i++) {
    setTimeout(() => {
      const useEmoji = Math.random() > 0.5;
      const c = document.createElement('div');
      c.className = 'confetti';
      if (useEmoji) {
        c.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        c.style.fontSize = (0.9 + Math.random()) + 'rem';
      } else {
        c.style.width = (6 + Math.random() * 9) + 'px';
        c.style.height = (6 + Math.random() * 9) + 'px';
        c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        c.style.background = colors[Math.floor(Math.random() * colors.length)];
      }
      c.style.left = Math.random() * 100 + 'vw';
      c.style.animationDuration = (2 + Math.random() * 2.5) + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }, i * 25);
  }
}