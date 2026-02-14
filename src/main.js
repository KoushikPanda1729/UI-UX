import './style.css'

// ===== HTML CONTENT =====
document.querySelector('#app').innerHTML = `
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

  <!-- PROMISE / FINALE -->
  <section class="promise-section" id="finale">
    <canvas id="fireworks-canvas"></canvas>
    <div class="promise-heart">💗</div>
    <div class="promise-text" data-animate>I Love You, Forever & Always</div>
    <div class="promise-sub" data-animate>Today, tomorrow, and for all the days of my life</div>
  </section>
`

// ===== ENVELOPE INTRO =====
const envelope = document.getElementById('envelope')
let siteRevealed = false

function revealSite() {
  if (siteRevealed) return
  siteRevealed = true
  envelope.classList.add('opened')
  setTimeout(() => {
    envelope.style.display = 'none'
    launchBloomBurst()
  }, 1200)
}

envelope.addEventListener('click', revealSite)
envelope.addEventListener('touchstart', revealSite, { passive: true })

// ===== STARFIELD =====
const starfield = document.getElementById('starfield')
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div')
  star.className = 'star'
  star.style.left = Math.random() * 100 + '%'
  star.style.top = Math.random() * 100 + '%'
  star.style.width = star.style.height = (Math.random() * 2.5 + 0.5) + 'px'
  star.style.animationDelay = Math.random() * 4 + 's'
  star.style.animationDuration = (Math.random() * 3 + 2) + 's'
  starfield.appendChild(star)
}

// ===== INTRO BLOOM BURST ON LOAD =====
function launchBloomBurst() {
  const bloomEmojis = [
    '🌸', '🌺', '🌹', '🌷', '💐', '🪷', '🌻',
    '💖', '💗', '💕', '❤️', '💝', '💘', '🩷',
    '✨', '⭐', '🦋', '🪻', '🌼'
  ]

  const glow = document.createElement('div')
  glow.className = 'bloom-glow'
  document.body.appendChild(glow)
  setTimeout(() => glow.remove(), 2000)

  const overlay = document.createElement('div')
  overlay.className = 'bloom-overlay'
  document.body.appendChild(overlay)

  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2

  // Wave 1
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const el = document.createElement('div')
      el.className = 'bloom-particle'
      el.textContent = bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)]

      const angle = (Math.PI * 2 * i / 50) + (Math.random() - 0.5) * 0.6
      const distance = 150 + Math.random() * 300
      const tx = Math.cos(angle) * distance
      const ty = Math.sin(angle) * distance
      const rot = (Math.random() - 0.5) * 720
      const size = 20 + Math.random() * 24
      const duration = 2 + Math.random() * 1.5

      el.style.left = cx + 'px'
      el.style.top = cy + 'px'
      el.style.fontSize = size + 'px'
      el.style.setProperty('--tx', tx + 'px')
      el.style.setProperty('--ty', ty + 'px')
      el.style.setProperty('--rot', rot + 'deg')
      el.style.setProperty('--duration', duration + 's')

      overlay.appendChild(el)
      requestAnimationFrame(() => el.classList.add('burst'))
      setTimeout(() => el.remove(), duration * 1000 + 100)
    }, i * 25)
  }

  // Wave 2
  setTimeout(() => {
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const el = document.createElement('div')
        el.className = 'bloom-particle'
        el.textContent = bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)]

        const angle = Math.random() * Math.PI * 2
        const distance = 200 + Math.random() * 350
        const tx = Math.cos(angle) * distance
        const ty = Math.sin(angle) * distance
        const size = 16 + Math.random() * 20
        const duration = 2.5 + Math.random() * 1.5

        el.style.left = cx + 'px'
        el.style.top = cy + 'px'
        el.style.fontSize = size + 'px'
        el.style.setProperty('--tx', tx + 'px')
        el.style.setProperty('--ty', ty + 'px')
        el.style.setProperty('--rot', (Math.random() - 0.5) * 500 + 'deg')
        el.style.setProperty('--duration', duration + 's')

        overlay.appendChild(el)
        requestAnimationFrame(() => el.classList.add('burst'))
        setTimeout(() => el.remove(), duration * 1000 + 100)
      }, i * 40)
    }
  }, 350)

  setTimeout(() => overlay.remove(), 6000)
}

// ===== FLOATING HEARTS CANVAS =====
const canvas = document.getElementById('hearts-canvas')
const ctx = canvas.getContext('2d')

function resizeCanvas() {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}
resizeCanvas()
window.addEventListener('resize', resizeCanvas)

class FloatingHeart {
  constructor() { this.reset() }
  reset() {
    this.x = Math.random() * canvas.width
    this.y = canvas.height + 20
    this.size = Math.random() * 14 + 6
    this.speedY = Math.random() * 0.8 + 0.3
    this.speedX = (Math.random() - 0.5) * 0.4
    this.opacity = Math.random() * 0.25 + 0.05
    this.wobble = Math.random() * Math.PI * 2
    this.wobbleSpeed = Math.random() * 0.02 + 0.01
  }
  update() {
    this.y -= this.speedY
    this.wobble += this.wobbleSpeed
    this.x += Math.sin(this.wobble) * 0.5 + this.speedX
    if (this.y < -20) this.reset()
  }
  draw() {
    ctx.save()
    ctx.globalAlpha = this.opacity
    ctx.font = `${this.size}px serif`
    ctx.fillText('❤', this.x, this.y)
    ctx.restore()
  }
}

const hearts = Array.from({ length: 25 }, () => new FloatingHeart())

function animateHearts() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  hearts.forEach(h => { h.update(); h.draw() })
  requestAnimationFrame(animateHearts)
}
animateHearts()

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay))
    }
  })
}, { threshold: 0.15 })

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el))

// ===== TYPEWRITER EFFECT =====
const typewriterTarget = document.getElementById('typewriter-target')
const letterSign = document.getElementById('letter-sign')
let typewriterStarted = false

const typewriterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !typewriterStarted) {
      typewriterStarted = true
      startTypewriter()
    }
  })
}, { threshold: 0.3 })

typewriterObserver.observe(typewriterTarget)

function startTypewriter() {
  const paragraphs = typewriterTarget.querySelectorAll('p')
  const texts = Array.from(paragraphs).map(p => p.textContent)

  // Hide sign initially
  letterSign.style.opacity = '0'
  letterSign.style.transition = 'opacity 0.8s ease'

  // Clear all paragraphs
  paragraphs.forEach(p => {
    p.textContent = ''
    p.style.minHeight = '1.5em'
  })

  let pIdx = 0
  let charIdx = 0

  function typeNext() {
    if (pIdx >= texts.length) {
      // Show signature with fade
      setTimeout(() => { letterSign.style.opacity = '1' }, 300)
      return
    }
    if (charIdx <= texts[pIdx].length) {
      paragraphs[pIdx].textContent = texts[pIdx].slice(0, charIdx)
      charIdx++
      setTimeout(typeNext, 22)
    } else {
      pIdx++
      charIdx = 0
      setTimeout(typeNext, 200)
    }
  }

  typeNext()
}

// ===== 3D TILT ON REASON CARDS (desktop) =====
const isMobile = window.matchMedia('(max-width: 768px)').matches

if (!isMobile) {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      card.style.transform = `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.03)`
      card.style.boxShadow = `${-x * 20}px ${y * 20}px 40px rgba(255, 50, 80, 0.12)`
    })
    card.addEventListener('mouseleave', () => {
      card.style.transform = ''
      card.style.boxShadow = ''
    })
  })
}

// ===== FIREWORKS ON FINALE =====
const fwCanvas = document.getElementById('fireworks-canvas')
const fwCtx = fwCanvas.getContext('2d')
let fireworksActive = false
let fireworkParticles = []

function resizeFwCanvas() {
  const section = document.getElementById('finale')
  fwCanvas.width = section.offsetWidth
  fwCanvas.height = section.offsetHeight
}
resizeFwCanvas()
window.addEventListener('resize', resizeFwCanvas)

class FireworkParticle {
  constructor(x, y, color) {
    this.x = x
    this.y = y
    const angle = Math.random() * Math.PI * 2
    const speed = Math.random() * 4 + 1.5
    this.vx = Math.cos(angle) * speed
    this.vy = Math.sin(angle) * speed
    this.alpha = 1
    this.color = color
    this.size = Math.random() * 2.5 + 1
    this.decay = Math.random() * 0.015 + 0.008
    this.gravity = 0.03
  }
  update() {
    this.x += this.vx
    this.y += this.vy
    this.vy += this.gravity
    this.vx *= 0.99
    this.alpha -= this.decay
  }
  draw() {
    fwCtx.save()
    fwCtx.globalAlpha = Math.max(this.alpha, 0)
    fwCtx.beginPath()
    fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    fwCtx.fillStyle = this.color
    fwCtx.shadowBlur = 8
    fwCtx.shadowColor = this.color
    fwCtx.fill()
    fwCtx.restore()
  }
}

function launchFirework() {
  const colors = ['#ff2d55', '#ff6b8a', '#ff8fa3', '#ffb3c1', '#ffccd5', '#ffd700', '#ff69b4', '#ff1493']
  const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1
  const y = Math.random() * fwCanvas.height * 0.4 + fwCanvas.height * 0.1
  const color = colors[Math.floor(Math.random() * colors.length)]

  for (let i = 0; i < 60; i++) {
    fireworkParticles.push(new FireworkParticle(x, y, color))
  }
}

function animateFireworks() {
  if (!fireworksActive) return
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height)
  fireworkParticles = fireworkParticles.filter(p => p.alpha > 0)
  fireworkParticles.forEach(p => { p.update(); p.draw() })
  requestAnimationFrame(animateFireworks)
}

const finaleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !fireworksActive) {
      fireworksActive = true
      resizeFwCanvas()
      animateFireworks()
      // Launch fireworks in sequence
      launchFirework()
      setTimeout(launchFirework, 400)
      setTimeout(launchFirework, 900)
      setTimeout(launchFirework, 1500)
      // Keep launching
      setInterval(() => {
        if (fireworksActive) {
          launchFirework()
          if (Math.random() > 0.5) setTimeout(launchFirework, 200)
        }
      }, 1800)
    }
    if (!entry.isIntersecting) {
      fireworksActive = false
    }
  })
}, { threshold: 0.2 })

finaleObserver.observe(document.getElementById('finale'))

// ===== PARALLAX FLOATING ELEMENTS =====
const parallaxEmojis = ['🌸', '💕', '✨', '🦋', '🌹', '💖', '🪷', '⭐']
const parallaxEls = []

for (let i = 0; i < 15; i++) {
  const el = document.createElement('div')
  el.className = 'parallax-float'
  el.textContent = parallaxEmojis[Math.floor(Math.random() * parallaxEmojis.length)]
  el.style.left = Math.random() * 100 + '%'
  el.style.top = Math.random() * 400 + 'vh'
  el.style.fontSize = (Math.random() * 20 + 12) + 'px'
  el.style.opacity = Math.random() * 0.3 + 0.1
  el.style.animationDuration = (Math.random() * 6 + 8) + 's'
  el.style.animationDelay = Math.random() * -10 + 's'
  document.body.appendChild(el)
  parallaxEls.push({ el, speed: Math.random() * 0.3 + 0.1 })
}

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY
  parallaxEls.forEach(({ el, speed }) => {
    el.style.transform = `translateY(${-scrollY * speed}px)`
  })
}, { passive: true })

// ===== SPARKLE CURSOR TRAIL (desktop) =====
const sparkles = ['✨', '💕', '💖', '⭐', '🌸']
let sparkleThrottle = 0

document.addEventListener('mousemove', (e) => {
  sparkleThrottle++
  if (sparkleThrottle % 4 !== 0) return

  const sparkle = document.createElement('div')
  sparkle.className = 'sparkle'
  sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)]
  sparkle.style.left = e.clientX + (Math.random() - 0.5) * 20 + 'px'
  sparkle.style.top = e.clientY + (Math.random() - 0.5) * 20 + 'px'
  document.body.appendChild(sparkle)
  setTimeout(() => sparkle.remove(), 1000)
})

// ===== CLICK HEART BURST =====
document.addEventListener('click', (e) => {
  const heartEmojis = ['❤️', '💖', '💕', '💗', '💝', '💘']
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('div')
    heart.className = 'click-heart'
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
    heart.style.left = e.clientX + (Math.random() - 0.5) * 60 + 'px'
    heart.style.top = e.clientY + 'px'
    heart.style.animationDuration = (Math.random() * 1 + 1.5) + 's'
    document.body.appendChild(heart)
    setTimeout(() => heart.remove(), 2500)
  }
})

// ===== AUTO-FALLING PARTICLES =====
const autoParticles = ['💖', '🌸', '✨', '💕', '❤️', '🩷', '💗', '🌹', '⭐', '💘', '🪻', '🌷']

function spawnAutoParticle() {
  const particle = document.createElement('div')
  particle.className = 'auto-particle'
  particle.textContent = autoParticles[Math.floor(Math.random() * autoParticles.length)]
  particle.style.left = Math.random() * 100 + 'vw'
  particle.style.fontSize = (Math.random() * 16 + 10) + 'px'

  const duration = Math.random() * 4 + 5
  particle.style.animationDuration = duration + 's'
  particle.style.setProperty('--sway', (Math.random() - 0.5) * 80 + 'px')

  document.body.appendChild(particle)
  setTimeout(() => particle.remove(), duration * 1000 + 100)
}

const spawnInterval = isMobile ? 700 : 400
setInterval(spawnAutoParticle, spawnInterval)

for (let i = 0; i < 6; i++) {
  setTimeout(spawnAutoParticle, i * 250)
}

// ===== MOBILE TOUCH TRAIL =====
let touchThrottle = 0

document.addEventListener('touchmove', (e) => {
  touchThrottle++
  if (touchThrottle % 3 !== 0) return

  const touch = e.touches[0]
  const touchSparkles = ['✨', '💖', '💕', '🌸', '💗', '⭐']
  const sparkle = document.createElement('div')
  sparkle.className = 'touch-sparkle'
  sparkle.textContent = touchSparkles[Math.floor(Math.random() * touchSparkles.length)]
  sparkle.style.left = touch.clientX + (Math.random() - 0.5) * 30 + 'px'
  sparkle.style.top = touch.clientY + (Math.random() - 0.5) * 30 + 'px'
  document.body.appendChild(sparkle)
  setTimeout(() => sparkle.remove(), 800)
}, { passive: true })

// ===== MOBILE TAP BURST =====
document.addEventListener('touchstart', (e) => {
  const touch = e.touches[0]
  const heartEmojis = ['❤️', '💖', '💕', '💗', '💝', '🌸']
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement('div')
    heart.className = 'click-heart'
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
    heart.style.left = touch.clientX + (Math.random() - 0.5) * 50 + 'px'
    heart.style.top = touch.clientY + 'px'
    heart.style.animationDuration = (Math.random() * 1 + 1.5) + 's'
    document.body.appendChild(heart)
    setTimeout(() => heart.remove(), 2500)
  }
}, { passive: true })
