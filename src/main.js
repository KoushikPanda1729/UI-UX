import "./style.css";

// ===== BACKGROUND ROMANTIC MUSIC =====
const bgMusic = new Audio('/sonican-music-for-valentine-cinematic-love-462815.mp3')
bgMusic.loop = true
bgMusic.volume = 0

function startBackgroundMusic() {
  bgMusic.play().then(() => {
    musicPlaying = true
    // Show the toggle button
    const toggle = document.getElementById('music-toggle')
    if (toggle) {
      toggle.style.display = 'flex'
      toggle.classList.add('playing')
    }
    // Gentle fade-in over 2 seconds
    let vol = 0
    const fadeIn = setInterval(() => {
      vol += 0.02
      if (vol >= 0.5) {
        vol = 0.5
        clearInterval(fadeIn)
      }
      bgMusic.volume = vol
    }, 40)
  }).catch(() => {})
}

// ===== SOUND EFFECTS (Web Audio API) =====
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

// Sweet magical pop sound
function playPopSound() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;

    // Main chime tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
    osc1.frequency.exponentialRampToValueAtTime(660, now + 0.3);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.4);

    // Sparkle overtone
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1320, now + 0.05);
    osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.12);
    osc2.frequency.exponentialRampToValueAtTime(990, now + 0.35);
    gain2.gain.setValueAtTime(0.08, now + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.05);
    osc2.stop(now + 0.35);

    // Soft high sparkle
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = "triangle";
    osc3.frequency.setValueAtTime(2640, now + 0.03);
    osc3.frequency.exponentialRampToValueAtTime(1980, now + 0.2);
    gain3.gain.setValueAtTime(0.04, now + 0.03);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc3.connect(gain3);
    gain3.connect(ctx.destination);
    osc3.start(now + 0.03);
    osc3.stop(now + 0.25);
  } catch (e) {
    // Audio not supported, fail silently
  }
}

// Envelope open whoosh sound
function playOpenSound() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;

    // Swoosh with noise
    const bufferSize = ctx.sampleRate * 0.8;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(500, now);
    filter.frequency.exponentialRampToValueAtTime(2000, now + 0.3);
    filter.Q.value = 1;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.12, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // Rising chime
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(330, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.5);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.7);
  } catch (e) {}
}

// Yes button celebration sound
function playCelebrationSound() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, now + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.15 + 0.5);
    });
  } catch (e) {}
}

// ===== ROMANTIC TAP SOUNDS (multiple variations!) =====

// 1. Warm chord chime (C major)
function playChimeSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    const frequencies = [523, 659, 784]
    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      osc.frequency.linearRampToValueAtTime(freq * 1.003, now + 0.15)
      osc.frequency.linearRampToValueAtTime(freq, now + 0.3)
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.06, now + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.02)
      osc.stop(now + 0.7)
    })
    const sparkOsc = ctx.createOscillator()
    const sparkGain = ctx.createGain()
    sparkOsc.type = 'triangle'
    sparkOsc.frequency.setValueAtTime(2093, now + 0.05)
    sparkOsc.frequency.exponentialRampToValueAtTime(1568, now + 0.25)
    sparkGain.gain.setValueAtTime(0.02, now + 0.05)
    sparkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
    sparkOsc.connect(sparkGain)
    sparkGain.connect(ctx.destination)
    sparkOsc.start(now + 0.05)
    sparkOsc.stop(now + 0.35)
  } catch (e) {}
}

// 2. Harp glissando — sweeping magical arpeggio
function playHarpSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    // C major pentatonic ascending: C5 D5 E5 G5 A5 C6
    const notes = [523, 587, 659, 784, 880, 1047]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const t = now + i * 0.06
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.07, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.9)
    })
  } catch (e) {}
}

// 3. Music box tinkle — delicate high notes
function playMusicBoxSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    // Two gentle bell-like tones
    const notes = [1319, 1568] // E6, G6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const t = now + i * 0.12
      gain.gain.setValueAtTime(0.08, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.8)

      // Overtone for bell quality
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.value = freq * 2.5
      gain2.gain.setValueAtTime(0.015, t)
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.start(t)
      osc2.stop(t + 0.35)
    })
  } catch (e) {}
}

// 4. Wind chime — random gentle tinkles
function playWindChimeSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    const chimeNotes = [1047, 1175, 1319, 1397, 1568, 1760] // C6-A6
    const count = 3 + Math.floor(Math.random() * 3)
    for (let i = 0; i < count; i++) {
      const freq = chimeNotes[Math.floor(Math.random() * chimeNotes.length)]
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      const t = now + i * 0.08 + Math.random() * 0.04
      gain.gain.setValueAtTime(0.05, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5 + Math.random() * 0.3)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.9)
    }
  } catch (e) {}
}

// 5. Heartbeat pulse — soft loving thump-thump
function playHeartbeatSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    // Two soft thumps like a heartbeat
    for (let beat = 0; beat < 2; beat++) {
      const t = now + beat * 0.25
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(80, t)
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.15)
      gain.gain.setValueAtTime(0.15, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.25)

      // Warm overtone
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.value = 440
      gain2.gain.setValueAtTime(0.03, t + 0.02)
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.start(t + 0.02)
      osc2.stop(t + 0.2)
    }
  } catch (e) {}
}

// 6. Dreamy bell — deep warm resonance
function playDreamyBellSound() {
  try {
    const ctx = getAudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    // Rich bell with harmonics
    const fundamentals = [440, 554, 659] // A4, C#5, E5 (A major)
    fundamentals.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.05, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.03)
      osc.stop(now + 1.3)
    })
    // Shimmer
    const shimmer = ctx.createOscillator()
    const shimGain = ctx.createGain()
    shimmer.type = 'sine'
    shimmer.frequency.setValueAtTime(1760, now + 0.1)
    shimmer.frequency.exponentialRampToValueAtTime(1320, now + 0.4)
    shimGain.gain.setValueAtTime(0.015, now + 0.1)
    shimGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
    shimmer.connect(shimGain)
    shimGain.connect(ctx.destination)
    shimmer.start(now + 0.1)
    shimmer.stop(now + 0.55)
  } catch (e) {}
}

// Randomize which romantic sound plays on each tap!
const romanticSounds = [playChimeSound, playHarpSound, playMusicBoxSound, playWindChimeSound, playHeartbeatSound, playDreamyBellSound]
let lastSoundIndex = -1

function playRomanticTapSound() {
  // Never repeat the same sound twice in a row
  let idx = Math.floor(Math.random() * romanticSounds.length)
  while (idx === lastSoundIndex) {
    idx = Math.floor(Math.random() * romanticSounds.length)
  }
  lastSoundIndex = idx
  romanticSounds[idx]()
}

// ===== HTML CONTENT =====
document.querySelector("#app").innerHTML = `
  <!-- ENVELOPE INTRO -->
  <div class="envelope-intro" id="envelope">
    <div class="envelope-wrapper">
      <div class="envelope-heart">💌</div>
      <div class="envelope-text">A Letter For You</div>
      <div class="envelope-tap">tap to open</div>
    </div>
  </div>

  <!-- STAR FIELD -->
  <div class="starfield" id="starfield"></div>

  <!-- AURORA -->
  <div class="aurora">
    <div class="aurora-band aurora-band-1"></div>
    <div class="aurora-band aurora-band-2"></div>
    <div class="aurora-band aurora-band-3"></div>
  </div>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-particles" id="hero-particles"></div>
    <div class="heart-icon">💖</div>
    <h1 class="hero-title">Happy Valentine's Day</h1>
    <p class="hero-subtitle">To the most beautiful soul in my universe</p>
    <div class="scroll-hint">
      <span class="scroll-arrow">↓</span>
    </div>
  </section>

  <!-- LOVE LETTER -->
  <section class="love-letter">
    <div class="letter-card" data-animate>
      <div class="letter-greeting">My Dearest Love,</div>
      <div class="letter-body" id="typewriter-target">
        <p>Every moment with you feels like a beautiful dream I never want to wake up from. You are the reason my heart beats with purpose, and every sunrise is brighter because you're in my life.</p>
        <p>Your smile lights up the darkest rooms, your laugh is my favorite melody, and your love is the greatest gift I've ever received. I fall deeper in love with you every single day.</p>
        <p>Today and every day, I want you to know — you are my everything. My best friend, my soulmate, my forever Valentine.</p>
      </div>
      <div class="letter-sign" id="letter-sign">Forever Yours ❤️</div>
    </div>
  </section>

  <!-- REASONS I LOVE YOU -->
  <section class="reasons">
    <h2 class="section-title" data-animate>Reasons I Love You</h2>
    <div class="reasons-grid">
      <div class="reason-card" data-animate data-delay="0" data-tilt>
        <div class="reason-emoji">✨</div>
        <div class="reason-text">Your smile that makes everything better, even on the hardest days</div>
      </div>
      <div class="reason-card" data-animate data-delay="100" data-tilt>
        <div class="reason-emoji">🌙</div>
        <div class="reason-text">The way you make even ordinary moments feel magical and special</div>
      </div>
      <div class="reason-card" data-animate data-delay="200" data-tilt>
        <div class="reason-emoji">🦋</div>
        <div class="reason-text">Your kindness and the beautiful way you care for everyone around you</div>
      </div>
      <div class="reason-card" data-animate data-delay="300" data-tilt>
        <div class="reason-emoji">🔥</div>
        <div class="reason-text">Your strength and passion that inspires me to be a better person</div>
      </div>
      <div class="reason-card" data-animate data-delay="400" data-tilt>
        <div class="reason-emoji">🎵</div>
        <div class="reason-text">Your laughter — the most beautiful sound in the entire world</div>
      </div>
      <div class="reason-card" data-animate data-delay="500" data-tilt>
        <div class="reason-emoji">🌹</div>
        <div class="reason-text">The way you love me — unconditionally, wholeheartedly, perfectly</div>
      </div>
    </div>
  </section>

  <!-- OUR MOMENTS TIMELINE -->
  <section class="timeline-section">
    <h2 class="section-title" data-animate>Our Love Story</h2>
    <div class="timeline">
      <div class="timeline-item" data-animate>
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-emoji">💫</div>
          <div class="timeline-label">The Day We Met</div>
          <div class="timeline-desc">When fate brought us together</div>
        </div>
      </div>
      <div class="timeline-item" data-animate>
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-emoji">🥰</div>
          <div class="timeline-label">First "I Love You"</div>
          <div class="timeline-desc">Three words that changed everything</div>
        </div>
      </div>
      <div class="timeline-item" data-animate>
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-emoji">💍</div>
          <div class="timeline-label">Forever Together</div>
          <div class="timeline-desc">The best decision of my life</div>
        </div>
      </div>
      <div class="timeline-item" data-animate>
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-emoji">💝</div>
          <div class="timeline-label">Today & Always</div>
          <div class="timeline-desc">Still falling deeper in love</div>
        </div>
      </div>
    </div>
  </section>

  <!-- LOVE QUOTES CAROUSEL -->
  <section class="quotes-section">
    <h2 class="section-title" data-animate>Words From My Heart</h2>
    <div class="quotes-carousel" data-animate>
      <div class="quote-card active" id="quote-0">
        <div class="quote-mark">"</div>
        <div class="quote-text">I loved you yesterday, I love you still. I always have, I always will.</div>
      </div>
      <div class="quote-card" id="quote-1">
        <div class="quote-mark">"</div>
        <div class="quote-text">In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.</div>
      </div>
      <div class="quote-card" id="quote-2">
        <div class="quote-mark">"</div>
        <div class="quote-text">You are my today and all of my tomorrows. Every love story is beautiful, but ours is my favorite.</div>
      </div>
      <div class="quote-card" id="quote-3">
        <div class="quote-mark">"</div>
        <div class="quote-text">If I had a flower for every time you made me smile, I'd have a garden to walk in forever.</div>
      </div>
      <div class="quote-dots" id="quote-dots"></div>
    </div>
  </section>

  <!-- LOVE COUNTER -->
  <section class="counter-section">
    <h2 class="section-title" data-animate>Every Second With You Counts</h2>
    <div class="neon-heart" data-animate>
      <div class="neon-heart-shape">❤️</div>
    </div>
    <div class="counter-grid" data-animate>
      <div class="counter-box">
        <div class="counter-number" id="counter-days">0</div>
        <div class="counter-label">Days</div>
      </div>
      <div class="counter-box">
        <div class="counter-number" id="counter-hours">0</div>
        <div class="counter-label">Hours</div>
      </div>
      <div class="counter-box">
        <div class="counter-number" id="counter-mins">0</div>
        <div class="counter-label">Minutes</div>
      </div>
      <div class="counter-box">
        <div class="counter-number" id="counter-secs">0</div>
        <div class="counter-label">Seconds</div>
      </div>
    </div>
    <div class="counter-since" data-animate>of loving you ❤️</div>
  </section>

  <!-- WILL YOU BE MY VALENTINE? -->
  <section class="valentine-ask" id="valentine-ask">
    <h2 class="section-title" data-animate>One More Thing...</h2>
    <div class="ask-card" data-animate>
      <div class="ask-emoji">🌹</div>
      <div class="ask-question">Will you be my Valentine?</div>
      <div class="ask-buttons">
        <button class="ask-btn ask-yes" id="btn-yes">Yes! 💖</button>
        <button class="ask-btn ask-no" id="btn-no">No 😢</button>
      </div>
      <div class="ask-result" id="ask-result">
        <div class="result-emoji">🥰💖🎉</div>
        <div class="result-text">I knew it! I love you so much!</div>
      </div>
    </div>
  </section>

  <!-- PROMISE / FINALE -->
  <section class="promise-section" id="finale">
    <canvas id="fireworks-canvas"></canvas>
    <div class="promise-heart">💗</div>
    <div class="promise-text" data-animate>I Love You, Forever & Always</div>
    <div class="promise-sub" data-animate>Today, tomorrow, and for all the days of my life</div>
  </section>

  <!-- FLOATING BUBBLES -->
  <div class="bubbles-container" id="bubbles-container"></div>

  <!-- MUSIC TOGGLE -->
  <button class="music-toggle" id="music-toggle" title="Toggle Music">
    <span class="music-icon">❤️</span>
    <span class="music-waves">
      <span class="wave"></span>
      <span class="wave"></span>
      <span class="wave"></span>
    </span>
  </button>

  <!-- LOVE REWARDS -->
  <div class="love-rewards" id="love-rewards">
    <div class="reward-score-row">
      <span class="reward-heart">💖</span>
      <span class="reward-count" id="reward-count">0</span>
      <span class="reward-label">kisses</span>
    </div>
    <div class="reward-progress-row">
      <div class="reward-next-emoji" id="reward-next-emoji">🍫</div>
      <div class="reward-bar">
        <div class="reward-bar-fill" id="reward-bar-fill"></div>
      </div>
      <span class="reward-bar-text" id="reward-bar-text">0/5</span>
    </div>
  </div>

  <!-- REWARD UNLOCK POPUP -->
  <div class="reward-popup" id="reward-popup">
    <div class="reward-popup-emoji" id="reward-popup-emoji"></div>
    <div class="reward-popup-title">Reward Unlocked! 🎉</div>
    <div class="reward-popup-msg" id="reward-popup-msg"></div>
  </div>
`;

// ===== MUSIC TOGGLE BUTTON =====
const musicToggle = document.getElementById('music-toggle')
let musicPlaying = false

musicToggle.style.display = 'none' // hidden until music starts

function updateMusicToggle() {
  if (musicPlaying) {
    musicToggle.classList.add('playing')
    musicToggle.classList.remove('paused')
    musicToggle.title = 'Pause Music'
  } else {
    musicToggle.classList.remove('playing')
    musicToggle.classList.add('paused')
    musicToggle.title = 'Play Music'
  }
}

musicToggle.addEventListener('click', (e) => {
  e.stopPropagation()
  if (musicPlaying) {
    // Fade out
    let vol = bgMusic.volume
    const fadeOut = setInterval(() => {
      vol -= 0.03
      if (vol <= 0) {
        vol = 0
        bgMusic.pause()
        clearInterval(fadeOut)
      }
      bgMusic.volume = vol
    }, 30)
    musicPlaying = false
  } else {
    bgMusic.play()
    // Fade in
    let vol = 0
    bgMusic.volume = 0
    const fadeIn = setInterval(() => {
      vol += 0.02
      if (vol >= 0.5) {
        vol = 0.5
        clearInterval(fadeIn)
      }
      bgMusic.volume = vol
    }, 40)
    musicPlaying = true
  }
  updateMusicToggle()
})

// ===== ENVELOPE INTRO =====
const envelope = document.getElementById("envelope");
let siteRevealed = false;

function revealSite() {
  if (siteRevealed) return;
  siteRevealed = true;
  playOpenSound();
  startBackgroundMusic();
  showHud();

  // Step 1: Bloom burst ON the envelope screen
  const envelopeBloomEmojis = [
    "🌸",
    "🌺",
    "🌹",
    "🌷",
    "💐",
    "🪷",
    "🌻",
    "🌼",
    "🪻",
    "💖",
    "💗",
    "💕",
    "❤️",
    "💝",
    "🩷",
    "✨",
    "🦋",
  ];

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  // Glow flash on envelope
  const glow = document.createElement("div");
  glow.className = "bloom-glow";
  glow.style.zIndex = "999999";
  document.body.appendChild(glow);
  setTimeout(() => glow.remove(), 2000);

  // Bloom particles on envelope screen
  const envelopeOverlay = document.createElement("div");
  envelopeOverlay.className = "bloom-overlay";
  envelopeOverlay.style.zIndex = "999998";
  document.body.appendChild(envelopeOverlay);

  // Wave 1 — big bloom from center
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "bloom-particle";
      el.textContent =
        envelopeBloomEmojis[
          Math.floor(Math.random() * envelopeBloomEmojis.length)
        ];

      const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.5;
      const distance = 120 + Math.random() * 280;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const size = 22 + Math.random() * 26;
      const duration = 1.8 + Math.random() * 1.2;

      el.style.left = cx + "px";
      el.style.top = cy + "px";
      el.style.fontSize = size + "px";
      el.style.setProperty("--tx", tx + "px");
      el.style.setProperty("--ty", ty + "px");
      el.style.setProperty("--rot", (Math.random() - 0.5) * 600 + "deg");
      el.style.setProperty("--duration", duration + "s");

      envelopeOverlay.appendChild(el);
      requestAnimationFrame(() => el.classList.add("burst"));
      setTimeout(() => el.remove(), duration * 1000 + 100);
    }, i * 20);
  }

  // Wave 2 — scattered petals
  setTimeout(() => {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "bloom-particle";
        el.textContent =
          envelopeBloomEmojis[
            Math.floor(Math.random() * envelopeBloomEmojis.length)
          ];

        const angle = Math.random() * Math.PI * 2;
        const distance = 180 + Math.random() * 350;
        const size = 16 + Math.random() * 20;
        const duration = 2 + Math.random() * 1.5;

        el.style.left = cx + "px";
        el.style.top = cy + "px";
        el.style.fontSize = size + "px";
        el.style.setProperty("--tx", Math.cos(angle) * distance + "px");
        el.style.setProperty("--ty", Math.sin(angle) * distance + "px");
        el.style.setProperty("--rot", (Math.random() - 0.5) * 500 + "deg");
        el.style.setProperty("--duration", duration + "s");

        envelopeOverlay.appendChild(el);
        requestAnimationFrame(() => el.classList.add("burst"));
        setTimeout(() => el.remove(), duration * 1000 + 100);
      }, i * 35);
    }
  }, 300);

  // Step 2: After bloom plays, fade out envelope and reveal site
  setTimeout(() => {
    envelope.classList.add("opened");
  }, 800);

  setTimeout(() => {
    envelope.style.display = "none";
    envelopeOverlay.remove();
    // Site revealed — no extra bloom needed
  }, 2000);
}

envelope.addEventListener("click", revealSite);
envelope.addEventListener("touchstart", revealSite, { passive: true });

// ===== STARFIELD =====
const starfield = document.getElementById("starfield");
for (let i = 0; i < 120; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.width = star.style.height = Math.random() * 2.5 + 0.5 + "px";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration = Math.random() * 3 + 2 + "s";
  starfield.appendChild(star);
}

// ===== INTRO BLOOM BURST ON LOAD =====
function launchBloomBurst() {
  const bloomEmojis = [
    "🌸",
    "🌺",
    "🌹",
    "🌷",
    "💐",
    "🪷",
    "🌻",
    "💖",
    "💗",
    "💕",
    "❤️",
    "💝",
    "💘",
    "🩷",
    "✨",
    "⭐",
    "🦋",
    "🪻",
    "🌼",
  ];

  const glow = document.createElement("div");
  glow.className = "bloom-glow";
  document.body.appendChild(glow);
  setTimeout(() => glow.remove(), 2000);

  const overlay = document.createElement("div");
  overlay.className = "bloom-overlay";
  document.body.appendChild(overlay);

  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  // Wave 1
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "bloom-particle";
      el.textContent =
        bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)];

      const angle = (Math.PI * 2 * i) / 50 + (Math.random() - 0.5) * 0.6;
      const distance = 150 + Math.random() * 300;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const rot = (Math.random() - 0.5) * 720;
      const size = 20 + Math.random() * 24;
      const duration = 2 + Math.random() * 1.5;

      el.style.left = cx + "px";
      el.style.top = cy + "px";
      el.style.fontSize = size + "px";
      el.style.setProperty("--tx", tx + "px");
      el.style.setProperty("--ty", ty + "px");
      el.style.setProperty("--rot", rot + "deg");
      el.style.setProperty("--duration", duration + "s");

      overlay.appendChild(el);
      requestAnimationFrame(() => el.classList.add("burst"));
      setTimeout(() => el.remove(), duration * 1000 + 100);
    }, i * 25);
  }

  // Wave 2
  setTimeout(() => {
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "bloom-particle";
        el.textContent =
          bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)];

        const angle = Math.random() * Math.PI * 2;
        const distance = 200 + Math.random() * 350;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const size = 16 + Math.random() * 20;
        const duration = 2.5 + Math.random() * 1.5;

        el.style.left = cx + "px";
        el.style.top = cy + "px";
        el.style.fontSize = size + "px";
        el.style.setProperty("--tx", tx + "px");
        el.style.setProperty("--ty", ty + "px");
        el.style.setProperty("--rot", (Math.random() - 0.5) * 500 + "deg");
        el.style.setProperty("--duration", duration + "s");

        overlay.appendChild(el);
        requestAnimationFrame(() => el.classList.add("burst"));
        setTimeout(() => el.remove(), duration * 1000 + 100);
      }, i * 40);
    }
  }, 350);

  setTimeout(() => overlay.remove(), 6000);
}

// ===== FLOATING HEARTS CANVAS =====
const canvas = document.getElementById("hearts-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class FloatingHeart {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 20;
    this.size = Math.random() * 14 + 6;
    this.speedY = Math.random() * 0.8 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.25 + 0.05;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = Math.random() * 0.02 + 0.01;
  }
  update() {
    this.y -= this.speedY;
    this.wobble += this.wobbleSpeed;
    this.x += Math.sin(this.wobble) * 0.5 + this.speedX;
    if (this.y < -20) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.font = `${this.size}px serif`;
    ctx.fillText("❤", this.x, this.y);
    ctx.restore();
  }
}

const hearts = Array.from({ length: 25 }, () => new FloatingHeart());

function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((h) => {
    h.update();
    h.draw();
  });
  requestAnimationFrame(animateHearts);
}
animateHearts();

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(
          () => entry.target.classList.add("visible"),
          parseInt(delay),
        );
      }
    });
  },
  { threshold: 0.15 },
);

document
  .querySelectorAll("[data-animate]")
  .forEach((el) => observer.observe(el));

// ===== TYPEWRITER EFFECT =====
const typewriterTarget = document.getElementById("typewriter-target");
const letterSign = document.getElementById("letter-sign");
let typewriterStarted = false;

const typewriterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !typewriterStarted) {
        typewriterStarted = true;
        startTypewriter();
      }
    });
  },
  { threshold: 0.3 },
);

typewriterObserver.observe(typewriterTarget);

function startTypewriter() {
  const paragraphs = typewriterTarget.querySelectorAll("p");
  const texts = Array.from(paragraphs).map((p) => p.textContent);

  // Hide sign initially
  letterSign.style.opacity = "0";
  letterSign.style.transition = "opacity 0.8s ease";

  // Clear all paragraphs
  paragraphs.forEach((p) => {
    p.textContent = "";
    p.style.minHeight = "1.5em";
  });

  let pIdx = 0;
  let charIdx = 0;

  function typeNext() {
    if (pIdx >= texts.length) {
      // Show signature with fade
      setTimeout(() => {
        letterSign.style.opacity = "1";
      }, 300);
      return;
    }
    if (charIdx <= texts[pIdx].length) {
      paragraphs[pIdx].textContent = texts[pIdx].slice(0, charIdx);
      charIdx++;
      setTimeout(typeNext, 22);
    } else {
      pIdx++;
      charIdx = 0;
      setTimeout(typeNext, 200);
    }
  }

  typeNext();
}

// ===== 3D TILT ON REASON CARDS (desktop) =====
const isMobile = window.matchMedia("(max-width: 768px)").matches;

if (!isMobile) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`;
      card.style.boxShadow = `${-x * 20}px ${y * 20}px 40px rgba(255, 50, 80, 0.12)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

// ===== FIREWORKS ON FINALE =====
const fwCanvas = document.getElementById("fireworks-canvas");
const fwCtx = fwCanvas.getContext("2d");
let fireworksActive = false;
let fireworkParticles = [];

function resizeFwCanvas() {
  const section = document.getElementById("finale");
  fwCanvas.width = section.offsetWidth;
  fwCanvas.height = section.offsetHeight;
}
resizeFwCanvas();
window.addEventListener("resize", resizeFwCanvas);

class FireworkParticle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.color = color;
    this.size = Math.random() * 2.5 + 1;
    this.decay = Math.random() * 0.015 + 0.008;
    this.gravity = 0.03;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.vx *= 0.99;
    this.alpha -= this.decay;
  }
  draw() {
    fwCtx.save();
    fwCtx.globalAlpha = Math.max(this.alpha, 0);
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    fwCtx.fillStyle = this.color;
    fwCtx.shadowBlur = 8;
    fwCtx.shadowColor = this.color;
    fwCtx.fill();
    fwCtx.restore();
  }
}

function launchFirework() {
  const colors = [
    "#ff2d55",
    "#ff6b8a",
    "#ff8fa3",
    "#ffb3c1",
    "#ffccd5",
    "#ffd700",
    "#ff69b4",
    "#ff1493",
  ];
  const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
  const y = Math.random() * fwCanvas.height * 0.4 + fwCanvas.height * 0.1;
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 60; i++) {
    fireworkParticles.push(new FireworkParticle(x, y, color));
  }
}

function animateFireworks() {
  if (!fireworksActive) return;
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  fireworkParticles = fireworkParticles.filter((p) => p.alpha > 0);
  fireworkParticles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateFireworks);
}

const finaleObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !fireworksActive) {
        fireworksActive = true;
        resizeFwCanvas();
        animateFireworks();
        // Launch fireworks in sequence
        launchFirework();
        setTimeout(launchFirework, 400);
        setTimeout(launchFirework, 900);
        setTimeout(launchFirework, 1500);
        // Keep launching
        setInterval(() => {
          if (fireworksActive) {
            launchFirework();
            if (Math.random() > 0.5) setTimeout(launchFirework, 200);
          }
        }, 1800);
      }
      if (!entry.isIntersecting) {
        fireworksActive = false;
      }
    });
  },
  { threshold: 0.2 },
);

finaleObserver.observe(document.getElementById("finale"));

// ===== PARALLAX FLOATING ELEMENTS =====
const parallaxEmojis = ["🌸", "💕", "✨", "🦋", "🌹", "💖", "🪷", "⭐"];
const parallaxEls = [];

for (let i = 0; i < 15; i++) {
  const el = document.createElement("div");
  el.className = "parallax-float";
  el.textContent =
    parallaxEmojis[Math.floor(Math.random() * parallaxEmojis.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.top = Math.random() * 400 + "vh";
  el.style.fontSize = Math.random() * 20 + 12 + "px";
  el.style.opacity = Math.random() * 0.3 + 0.1;
  el.style.animationDuration = Math.random() * 6 + 8 + "s";
  el.style.animationDelay = Math.random() * -10 + "s";
  document.body.appendChild(el);
  parallaxEls.push({ el, speed: Math.random() * 0.3 + 0.1 });
}

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    parallaxEls.forEach(({ el, speed }) => {
      el.style.transform = `translateY(${-scrollY * speed}px)`;
    });
  },
  { passive: true },
);

// ===== SPARKLE CURSOR TRAIL (desktop) =====
const sparkles = ["✨", "💕", "💖", "⭐", "🌸"];
let sparkleThrottle = 0;

document.addEventListener("mousemove", (e) => {
  sparkleThrottle++;
  if (sparkleThrottle % 4 !== 0) return;

  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
  sparkle.style.left = e.clientX + (Math.random() - 0.5) * 20 + "px";
  sparkle.style.top = e.clientY + (Math.random() - 0.5) * 20 + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
});

// ===== ROMANTIC REWARD SYSTEM =====
let loveScore = 0
let lastRewardIndex = -1
const rewardEl = document.getElementById('love-rewards')
const rewardCount = document.getElementById('reward-count')
const rewardBarFill = document.getElementById('reward-bar-fill')
const rewardBarText = document.getElementById('reward-bar-text')
const rewardNextEmoji = document.getElementById('reward-next-emoji')
const rewardPopup = document.getElementById('reward-popup')
const rewardPopupEmoji = document.getElementById('reward-popup-emoji')
const rewardPopupMsg = document.getElementById('reward-popup-msg')

const loveRewards = [
  { at: 5,   emoji: '🍫', gift: 'Chocolate',     msg: 'A sweet chocolate just for you! 😘' },
  { at: 15,  emoji: '🌹', gift: 'Rose',           msg: 'A beautiful rose for my beautiful girl 🌹' },
  { at: 30,  emoji: '🧸', gift: 'Teddy Bear',     msg: 'A cuddly teddy to hold when I\'m not there 😊' },
  { at: 50,  emoji: '💍', gift: 'Promise Ring',   msg: 'I promise to love you forever ❤️' },
  { at: 75,  emoji: '🍰', gift: 'Cake Date',      msg: 'Let\'s share a cake together! 🎂' },
  { at: 100, emoji: '💐', gift: 'Bouquet',        msg: '100 kisses = 100 flowers for you 🌸' },
  { at: 150, emoji: '💎', gift: 'Diamond Heart',  msg: 'You\'re more precious than any diamond 💖' },
  { at: 200, emoji: '🌙', gift: 'Moonlight Date', msg: 'A romantic dinner under the stars ✨' },
  { at: 300, emoji: '👑', gift: 'Queen Crown',    msg: 'You are my queen, always & forever 👑' },
  { at: 500, emoji: '🌍', gift: 'World Trip',     msg: 'I\'d travel the whole world with you ✈️💕' },
]

const romanticMessages = [
  'Love you! 💖', 'Muaah! 💋', 'Cutie pie! 🧁', 'My sunshine! ☀️',
  'Forever yours 💕', 'Gorgeous 🌹', 'My queen 👑', 'So beautiful 💎',
  'Hugs! 🧸', 'Miss you! 😘', 'My angel 😇', 'My world 🌍',
  'Baby! 💗', 'My heart ❤️', 'Soulmate 💫', 'Dream girl ✨',
]

// Hide until envelope opens
rewardEl.style.display = 'none'

function showHud() {
  rewardEl.style.display = ''
  rewardEl.classList.add('reward-enter')
  updateRewardBar()
}

function getNextReward() {
  return loveRewards.find(r => loveScore < r.at) || loveRewards[loveRewards.length - 1]
}

function getPrevRewardAt() {
  const idx = loveRewards.findIndex(r => loveScore < r.at)
  return idx <= 0 ? 0 : loveRewards[idx - 1].at
}

function updateRewardBar() {
  const next = getNextReward()
  const prevAt = getPrevRewardAt()
  const progress = loveScore >= next.at ? 100 : ((loveScore - prevAt) / (next.at - prevAt)) * 100
  rewardBarFill.style.width = Math.min(progress, 100) + '%'
  rewardBarText.textContent = `${loveScore}/${next.at}`
  rewardNextEmoji.textContent = next.emoji
}

function checkRewardUnlock() {
  for (let i = 0; i < loveRewards.length; i++) {
    if (loveScore >= loveRewards[i].at && i > lastRewardIndex) {
      lastRewardIndex = i
      showRewardPopup(loveRewards[i])
    }
  }
}

function showRewardPopup(reward) {
  rewardPopupEmoji.textContent = reward.emoji
  rewardPopupMsg.textContent = reward.msg
  rewardPopup.classList.remove('show')
  void rewardPopup.offsetWidth
  rewardPopup.classList.add('show')
  playCelebrationSound()

  // Confetti burst
  const celebEmojis = ['🎉', '🎊', '💖', '✨', '🌟', reward.emoji]
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const cel = document.createElement('div')
      cel.className = 'confetti-piece'
      cel.textContent = celebEmojis[Math.floor(Math.random() * celebEmojis.length)]
      cel.style.left = Math.random() * window.innerWidth + 'px'
      cel.style.top = '-20px'
      cel.style.fontSize = (Math.random() * 18 + 14) + 'px'
      cel.style.setProperty('--fall-x', (Math.random() - 0.5) * 200 + 'px')
      cel.style.setProperty('--fall-rot', (Math.random() - 0.5) * 720 + 'deg')
      cel.style.animationDuration = (Math.random() * 2 + 2) + 's'
      document.body.appendChild(cel)
      setTimeout(() => cel.remove(), 4500)
    }, i * 60)
  }

  setTimeout(() => rewardPopup.classList.remove('show'), 4000)
}

function addLoveScore(x, y) {
  loveScore++
  rewardCount.textContent = loveScore

  // Pulse the meter
  rewardEl.classList.remove('reward-pulse')
  void rewardEl.offsetWidth
  rewardEl.classList.add('reward-pulse')

  // Floating romantic message
  const msg = romanticMessages[Math.floor(Math.random() * romanticMessages.length)]
  const floater = document.createElement('div')
  floater.className = 'floating-score'
  floater.textContent = msg
  floater.style.left = x + 'px'
  floater.style.top = (y - 25) + 'px'
  document.body.appendChild(floater)
  setTimeout(() => floater.remove(), 2000)

  updateRewardBar()
  checkRewardUnlock()
}


// ===== CLICK HEART BURST + GIFT SURPRISE =====
const tapGiftEmojis = ['🍫', '🎁', '🧸', '🌹', '💎', '🍰', '🧁', '🍬', '🎀', '💐', '🍭', '🥂', '💌', '🎂', '🪄', '👑', '🧴', '💍', '🎶', '🦋']

document.addEventListener("click", (e) => {
  playRomanticTapSound();
  const heartEmojis = ["❤️", "💖", "💕", "💗", "💝", "💘"];
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement("div");
    heart.className = "click-heart";
    heart.textContent =
      heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = e.clientX + (Math.random() - 0.5) * 60 + "px";
    heart.style.top = e.clientY + "px";
    heart.style.animationDuration = Math.random() * 1 + 1.5 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }

  // 🎁 Random gift appears on every tap!
  const gift = tapGiftEmojis[Math.floor(Math.random() * tapGiftEmojis.length)]
  const giftEl = document.createElement('div')
  giftEl.className = 'gift-surprise'
  giftEl.textContent = gift
  giftEl.style.left = e.clientX + 'px'
  giftEl.style.top = e.clientY + 'px'
  giftEl.style.fontSize = '2.5rem'
  document.body.appendChild(giftEl)
  setTimeout(() => giftEl.remove(), 2500)

  // Mini gifts burst out
  const miniGiftEmojis = ['🍫', '🍬', '🍭', '🎀', '✨', '💝', '🌸', '🧁']
  const count = 4 + Math.floor(Math.random() * 3)
  for (let g = 0; g < count; g++) {
    setTimeout(() => {
      const mini = document.createElement('div')
      mini.className = 'gift-mini-burst'
      mini.textContent = miniGiftEmojis[Math.floor(Math.random() * miniGiftEmojis.length)]
      const angle = (Math.PI * 2 * g / count) + (Math.random() - 0.5) * 0.6
      const dist = 25 + Math.random() * 45
      mini.style.left = e.clientX + 'px'
      mini.style.top = e.clientY + 'px'
      mini.style.fontSize = (0.8 + Math.random() * 0.5) + 'rem'
      mini.style.setProperty('--gift-x', Math.cos(angle) * dist + 'px')
      mini.style.setProperty('--gift-y', Math.sin(angle) * dist - 15 + 'px')
      document.body.appendChild(mini)
      setTimeout(() => mini.remove(), 1200)
    }, 150 + g * 40)
  }
});

// ===== AUTO-FALLING PARTICLES =====
const autoParticles = [
  "💖",
  "🌸",
  "✨",
  "💕",
  "❤️",
  "🩷",
  "💗",
  "🌹",
  "⭐",
  "💘",
  "🪻",
  "🌷",
];

function spawnAutoParticle() {
  const particle = document.createElement("div");
  particle.className = "auto-particle";
  particle.textContent =
    autoParticles[Math.floor(Math.random() * autoParticles.length)];
  particle.style.left = Math.random() * 100 + "vw";
  particle.style.fontSize = Math.random() * 16 + 10 + "px";

  const duration = Math.random() * 4 + 5;
  particle.style.animationDuration = duration + "s";
  particle.style.setProperty("--sway", (Math.random() - 0.5) * 80 + "px");

  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), duration * 1000 + 100);
}

const spawnInterval = isMobile ? 700 : 400;
setInterval(spawnAutoParticle, spawnInterval);

for (let i = 0; i < 6; i++) {
  setTimeout(spawnAutoParticle, i * 250);
}

// ===== MOBILE TOUCH TRAIL =====
let touchThrottle = 0;

document.addEventListener(
  "touchmove",
  (e) => {
    touchThrottle++;
    if (touchThrottle % 3 !== 0) return;

    const touch = e.touches[0];
    const touchSparkles = ["✨", "💖", "💕", "🌸", "💗", "⭐"];
    const sparkle = document.createElement("div");
    sparkle.className = "touch-sparkle";
    sparkle.textContent =
      touchSparkles[Math.floor(Math.random() * touchSparkles.length)];
    sparkle.style.left = touch.clientX + (Math.random() - 0.5) * 30 + "px";
    sparkle.style.top = touch.clientY + (Math.random() - 0.5) * 30 + "px";
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  },
  { passive: true },
);

// ===== MOBILE TAP BURST =====
document.addEventListener(
  "touchstart",
  (e) => {
    playRomanticTapSound();
    const touch = e.touches[0];
    const heartEmojis = ["❤️", "💖", "💕", "💗", "💝", "🌸"];
    for (let i = 0; i < 5; i++) {
      const heart = document.createElement("div");
      heart.className = "click-heart";
      heart.textContent =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = touch.clientX + (Math.random() - 0.5) * 50 + "px";
      heart.style.top = touch.clientY + "px";
      heart.style.animationDuration = Math.random() * 1 + 1.5 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 2500);
    }

    // 🎁 Gift surprise on mobile tap too!
    const gift = tapGiftEmojis[Math.floor(Math.random() * tapGiftEmojis.length)]
    const giftEl = document.createElement('div')
    giftEl.className = 'gift-surprise'
    giftEl.textContent = gift
    giftEl.style.left = touch.clientX + 'px'
    giftEl.style.top = touch.clientY + 'px'
    giftEl.style.fontSize = '2.5rem'
    document.body.appendChild(giftEl)
    setTimeout(() => giftEl.remove(), 2500)

    // Mini gifts burst
    const miniGiftEmojis = ['🍫', '🍬', '🍭', '🎀', '✨', '💝', '🌸', '🧁']
    const count = 4 + Math.floor(Math.random() * 3)
    for (let g = 0; g < count; g++) {
      setTimeout(() => {
        const mini = document.createElement('div')
        mini.className = 'gift-mini-burst'
        mini.textContent = miniGiftEmojis[Math.floor(Math.random() * miniGiftEmojis.length)]
        const angle = (Math.PI * 2 * g / count) + (Math.random() - 0.5) * 0.6
        const dist = 25 + Math.random() * 45
        mini.style.left = touch.clientX + 'px'
        mini.style.top = touch.clientY + 'px'
        mini.style.fontSize = (0.8 + Math.random() * 0.5) + 'rem'
        mini.style.setProperty('--gift-x', Math.cos(angle) * dist + 'px')
        mini.style.setProperty('--gift-y', Math.sin(angle) * dist - 15 + 'px')
        document.body.appendChild(mini)
        setTimeout(() => mini.remove(), 1200)
      }, 150 + g * 40)
    }
  },
  { passive: true },
);

// ===== LOVE QUOTES CAROUSEL =====
const quotes = document.querySelectorAll(".quote-card");
const dotsContainer = document.getElementById("quote-dots");
let currentQuote = 0;

quotes.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "quote-dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goToQuote(i));
  dotsContainer.appendChild(dot);
});

function goToQuote(idx) {
  quotes[currentQuote].classList.remove("active");
  dotsContainer.children[currentQuote].classList.remove("active");
  currentQuote = idx;
  quotes[currentQuote].classList.add("active");
  dotsContainer.children[currentQuote].classList.add("active");
}

setInterval(() => {
  goToQuote((currentQuote + 1) % quotes.length);
}, 4000);

// ===== LIVE LOVE COUNTER =====
// 🔥 Change this date to your actual anniversary!
const loveStartDate = new Date("2025-08-04T00:00:00");

function updateCounter() {
  const now = new Date();
  const diff = now - loveStartDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const daysEl = document.getElementById("counter-days");
  const hoursEl = document.getElementById("counter-hours");
  const minsEl = document.getElementById("counter-mins");
  const secsEl = document.getElementById("counter-secs");

  if (daysEl) daysEl.textContent = days.toLocaleString();
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
  if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// ===== WILL YOU BE MY VALENTINE? =====
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const askResult = document.getElementById("ask-result");
let noClickCount = 0;

function moveNoButton() {
  const askCard = btnNo.closest(".ask-buttons");
  const maxX = 150;
  const maxY = 60;
  const randomX = (Math.random() - 0.5) * maxX * 2;
  const randomY = Math.random() * maxY;

  btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
  btnNo.style.transition = "transform 0.3s ease";

  noClickCount++;
  if (noClickCount >= 3) btnNo.textContent = "Please? 🥺";
  if (noClickCount >= 5) btnNo.textContent = "You can't! 😤";
  if (noClickCount >= 8) {
    btnNo.textContent = "I won't let you 💪";
    btnNo.style.fontSize = "0.7rem";
  }
}

btnNo.addEventListener("mouseenter", moveNoButton);
btnNo.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    moveNoButton();
  },
  { passive: false },
);

btnYes.addEventListener("click", () => {
  askResult.classList.add("show");
  btnYes.style.display = "none";
  btnNo.style.display = "none";
  playCelebrationSound();
  launchConfetti();
});

function launchConfetti() {
  const confettiEmojis = [
    "🎉",
    "🎊",
    "💖",
    "❤️",
    "💕",
    "💗",
    "✨",
    "🌸",
    "🌹",
    "💐",
    "🩷",
    "💘",
    "🥳",
    "🦋",
  ];

  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti-piece";
      confetti.textContent =
        confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.top = "-20px";
      confetti.style.fontSize = Math.random() * 20 + 12 + "px";
      confetti.style.setProperty(
        "--fall-x",
        (Math.random() - 0.5) * 200 + "px",
      );
      confetti.style.setProperty(
        "--fall-rot",
        (Math.random() - 0.5) * 720 + "deg",
      );
      confetti.style.animationDuration = Math.random() * 2 + 2 + "s";

      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4500);
    }, i * 30);
  }
}

// ===== FLOATING LOVE BUBBLES WITH SECRET MESSAGES =====
const bubblesContainer = document.getElementById("bubbles-container");
const bubbleEmojis = [
  "💖",
  "💕",
  "💗",
  "❤️",
  "🩷",
  "💘",
  "🌹",
  "🌸",
  "🦋",
  "✨",
  "💝",
  "🪷",
];

const loveMessages = [
  "You are my everything 💖",
  "I love your smile 😊",
  "You make me complete ✨",
  "My heart is yours 💗",
  "Forever & always 💕",
  "You are so beautiful 🌹",
  "My favorite person 🥰",
  "I adore you 💘",
  "You light up my world 🌟",
  "My soulmate 💞",
  "I am so lucky 🍀",
  "You are magic 🪄",
  "My sunshine ☀️",
  "Queen of my heart 👑",
  "Dream come true 💫",
  "I choose you, always 💍",
  "You are perfect 🌸",
  "My happy place 🏡",
  "Can't stop loving you 🔥",
  "You + Me = Forever 🤍",
  "My angel 😇",
  "Crazy about you 🤪💖",
  "Best thing in my life ❤️",
  "You take my breath away 🌬️",
  "I love us 💑",
  "My heart skips a beat 💓",
  "You had me at hello 🫠",
  "Love of my life 💒",
  "My world revolves around you 🌍",
  "Every day is Valentine's with you 🌹",
];

// Shuffle messages so they feel random
const shuffledMessages = [...loveMessages].sort(() => Math.random() - 0.5);
let messageIndex = 0;
let totalBubblesSpawned = 0;

function spawnBubble() {
  const bubble = document.createElement("div");
  bubble.className = "love-bubble";

  const emoji = bubbleEmojis[Math.floor(Math.random() * bubbleEmojis.length)];
  bubble.textContent = emoji;

  // Pick a message
  const message = shuffledMessages[messageIndex % shuffledMessages.length];
  messageIndex++;

  // Varied sizes — some big juicy ones, some small cute ones
  const sizeRoll = Math.random();
  let size;
  if (sizeRoll > 0.85) {
    size = 65 + Math.random() * 20; // Big bubbles (15%)
  } else if (sizeRoll > 0.5) {
    size = 45 + Math.random() * 20; // Medium (35%)
  } else {
    size = 32 + Math.random() * 15; // Small (50%)
  }

  bubble.style.width = size + "px";
  bubble.style.height = size + "px";
  bubble.style.fontSize = size * 0.4 + "px";
  bubble.style.left = Math.random() * 88 + 6 + "%";

  const riseDur = Math.random() * 5 + 8;
  bubble.style.setProperty("--rise-dur", riseDur + "s");
  bubble.style.animationDelay =
    "0s, " + Math.random() * 2 + "s, " + Math.random() * 2 + "s";

  // Add sparkle ring to bigger bubbles
  if (size > 50) {
    const sparkle = document.createElement("div");
    sparkle.className = "bubble-sparkle";
    bubble.appendChild(sparkle);
  }

  totalBubblesSpawned++;

  function popBubble(x, y) {
    bubble.classList.add("popped");
    playPopSound();
    addLoveScore(x, y);

    // Bigger burst — 10 hearts flying in a circle
    const burstEmojis = ["💖", "💗", "💕", "❤️", "✨", "🌸", "💘", "🩷"];
    const burstCount = size > 50 ? 12 : 8;
    for (let i = 0; i < burstCount; i++) {
      const mini = document.createElement("div");
      mini.className = "bubble-pop-heart";
      mini.textContent =
        burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
      const angle = (Math.PI * 2 * i) / burstCount;
      const dist = 20 + Math.random() * 25;
      mini.style.left = x + Math.cos(angle) * dist + "px";
      mini.style.top = y + Math.sin(angle) * dist + "px";
      mini.style.fontSize = (size > 50 ? 1.2 : 0.9) + "rem";
      mini.style.setProperty(
        "--fly-x",
        Math.cos(angle) * (40 + Math.random() * 30) + "px",
      );
      mini.style.setProperty(
        "--fly-y",
        Math.sin(angle) * (40 + Math.random() * 30) + "px",
      );
      document.body.appendChild(mini);
      setTimeout(() => mini.remove(), 1000);
    }

    // Show the love message with glow!
    const msgEl = document.createElement("div");
    msgEl.className = "bubble-message";
    msgEl.textContent = message;
    msgEl.style.left = x + "px";
    msgEl.style.top = y + "px";

    // Bigger bubbles = bigger text
    if (size > 55) {
      msgEl.style.fontSize = "clamp(1.3rem, 4vw, 1.8rem)";
    }

    document.body.appendChild(msgEl);

    // Keep text on screen
    requestAnimationFrame(() => {
      const msgRect = msgEl.getBoundingClientRect();
      if (msgRect.right > window.innerWidth - 10) {
        msgEl.style.left = window.innerWidth - msgRect.width / 2 - 15 + "px";
      }
      if (msgRect.left < 10) {
        msgEl.style.left = msgRect.width / 2 + 15 + "px";
      }
    });

    setTimeout(() => msgEl.remove(), 4500);

    // 🎁 Surprise gift reveal after pop!
    const giftEmojis = ['🍫', '🎁', '🧸', '🌹', '💎', '🍰', '🧁', '🍬', '🎀', '💐', '🍭', '🥂', '💌', '🎂', '🪄']
    const mainGift = giftEmojis[Math.floor(Math.random() * giftEmojis.length)]

    // Big gift that floats up
    const giftEl = document.createElement('div')
    giftEl.className = 'gift-surprise'
    giftEl.textContent = mainGift
    giftEl.style.left = x + 'px'
    giftEl.style.top = y + 'px'
    giftEl.style.fontSize = (size > 50 ? '3rem' : '2.2rem')
    document.body.appendChild(giftEl)
    setTimeout(() => giftEl.remove(), 2500)

    // Small gift items burst out around the main gift
    const miniGifts = ['🍫', '🍬', '🍭', '🎀', '✨', '💝', '🌸']
    const giftCount = size > 50 ? 8 : 5
    for (let g = 0; g < giftCount; g++) {
      setTimeout(() => {
        const mini = document.createElement('div')
        mini.className = 'gift-mini-burst'
        mini.textContent = miniGifts[Math.floor(Math.random() * miniGifts.length)]
        const gAngle = (Math.PI * 2 * g / giftCount) + (Math.random() - 0.5) * 0.8
        const gDist = 30 + Math.random() * 50
        mini.style.left = x + 'px'
        mini.style.top = y + 'px'
        mini.style.fontSize = (0.8 + Math.random() * 0.6) + 'rem'
        mini.style.setProperty('--gift-x', Math.cos(gAngle) * gDist + 'px')
        mini.style.setProperty('--gift-y', Math.sin(gAngle) * gDist - 20 + 'px')
        document.body.appendChild(mini)
        setTimeout(() => mini.remove(), 1200)
      }, 200 + g * 50)
    }

    setTimeout(() => bubble.remove(), 350);
  }

  // Use pointerdown for unified click+touch handling — more reliable
  bubble.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    e.preventDefault();
    popBubble(e.clientX, e.clientY);
  });

  bubblesContainer.appendChild(bubble);
  setTimeout(
    () => {
      if (bubble.parentNode) bubble.remove();
    },
    (riseDur + 1) * 1000,
  );
}

// Spawn more frequently so there's always something to tap
setInterval(spawnBubble, isMobile ? 1800 : 1200);
// Initial burst of bubbles
for (let i = 0; i < 6; i++) setTimeout(spawnBubble, i * 400);

// ===== NEARBY BUBBLE POP FALLBACK =====
// If she taps close to a bubble but slightly misses, pop the nearest one
document.addEventListener(
  "pointerdown",
  (e) => {
    const allBubbles = bubblesContainer.querySelectorAll(
      ".love-bubble:not(.popped)",
    );
    if (allBubbles.length === 0) return;

    let nearest = null;
    let nearestDist = Infinity;

    allBubbles.forEach((b) => {
      const rect = b.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = b;
      }
    });

    // If tap was within 50px of a bubble, pop it
    if (nearest && nearestDist < 50) {
      nearest.dispatchEvent(
        new PointerEvent("pointerdown", {
          clientX: e.clientX,
          clientY: e.clientY,
          bubbles: false,
        }),
      );
    }
  },
  { passive: true },
);
