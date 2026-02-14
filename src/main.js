import './style.css'

// ===== HTML CONTENT =====
document.querySelector('#app').innerHTML = `
  <!-- HERO -->
  <section class="hero">
    <div class="heart-icon">💖</div>
    <h1 class="hero-title">Happy Valentine's Day</h1>
    <p class="hero-subtitle">To the most beautiful soul in my universe</p>
    <div class="scroll-hint">↓</div>
  </section>

  <!-- LOVE LETTER -->
  <section class="love-letter">
    <div class="letter-card" data-animate>
      <div class="letter-greeting">My Dearest Love,</div>
      <div class="letter-body">
        <p>Every moment with you feels like a beautiful dream I never want to wake up from. You are the reason my heart beats with purpose, and every sunrise is brighter because you're in my life.</p>
        <p>Your smile lights up the darkest rooms, your laugh is my favorite melody, and your love is the greatest gift I've ever received. I fall deeper in love with you every single day.</p>
        <p>Today and every day, I want you to know — you are my everything. My best friend, my soulmate, my forever Valentine.</p>
      </div>
      <div class="letter-sign">Forever Yours ❤️</div>
    </div>
  </section>

  <!-- REASONS I LOVE YOU -->
  <section class="reasons">
    <h2 class="section-title" data-animate>Reasons I Love You</h2>
    <div class="reasons-grid">
      <div class="reason-card" data-animate data-delay="0">
        <div class="reason-emoji">✨</div>
        <div class="reason-text">Your smile that makes everything better, even on the hardest days</div>
      </div>
      <div class="reason-card" data-animate data-delay="100">
        <div class="reason-emoji">🌙</div>
        <div class="reason-text">The way you make even ordinary moments feel magical and special</div>
      </div>
      <div class="reason-card" data-animate data-delay="200">
        <div class="reason-emoji">🦋</div>
        <div class="reason-text">Your kindness and the beautiful way you care for everyone around you</div>
      </div>
      <div class="reason-card" data-animate data-delay="300">
        <div class="reason-emoji">🔥</div>
        <div class="reason-text">Your strength and passion that inspires me to be a better person</div>
      </div>
      <div class="reason-card" data-animate data-delay="400">
        <div class="reason-emoji">🎵</div>
        <div class="reason-text">Your laughter — the most beautiful sound in the entire world</div>
      </div>
      <div class="reason-card" data-animate data-delay="500">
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
  <section class="promise-section">
    <div class="promise-heart">💗</div>
    <div class="promise-text" data-animate>I Love You, Forever & Always</div>
    <div class="promise-sub" data-animate>Today, tomorrow, and for all the days of my life</div>
  </section>
`

// ===== INTRO BLOOM BURST ON LOAD =====
function launchBloomBurst() {
  const bloomEmojis = [
    '🌸', '🌺', '🌹', '🌷', '💐', '🪷', '🌻',
    '💖', '💗', '💕', '❤️', '💝', '💘', '🩷',
    '✨', '⭐', '🦋', '🪻', '🌼'
  ]

  // Center glow flash
  const glow = document.createElement('div')
  glow.className = 'bloom-glow'
  document.body.appendChild(glow)
  setTimeout(() => glow.remove(), 2000)

  // Overlay container
  const overlay = document.createElement('div')
  overlay.className = 'bloom-overlay'
  document.body.appendChild(overlay)

  const cx = window.innerWidth / 2
  const cy = window.innerHeight / 2
  const totalParticles = 45

  for (let i = 0; i < totalParticles; i++) {
    setTimeout(() => {
      const el = document.createElement('div')
      el.className = 'bloom-particle'

      const emoji = bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)]
      el.textContent = emoji

      // Random direction from center
      const angle = (Math.PI * 2 * i / totalParticles) + (Math.random() - 0.5) * 0.6
      const distance = 150 + Math.random() * 250
      const tx = Math.cos(angle) * distance
      const ty = Math.sin(angle) * distance
      const rot = (Math.random() - 0.5) * 720
      const size = 18 + Math.random() * 22
      const duration = 2 + Math.random() * 1.5

      el.style.left = cx + 'px'
      el.style.top = cy + 'px'
      el.style.fontSize = size + 'px'
      el.style.setProperty('--tx', tx + 'px')
      el.style.setProperty('--ty', ty + 'px')
      el.style.setProperty('--rot', rot + 'deg')
      el.style.setProperty('--duration', duration + 's')

      overlay.appendChild(el)

      // Trigger animation
      requestAnimationFrame(() => {
        el.classList.add('burst')
      })

      setTimeout(() => el.remove(), duration * 1000 + 100)
    }, i * 30) // stagger each particle
  }

  // Second wave — slightly delayed, more spread
  setTimeout(() => {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => {
        const el = document.createElement('div')
        el.className = 'bloom-particle'

        const emoji = bloomEmojis[Math.floor(Math.random() * bloomEmojis.length)]
        el.textContent = emoji

        const angle = Math.random() * Math.PI * 2
        const distance = 200 + Math.random() * 300
        const tx = Math.cos(angle) * distance
        const ty = Math.sin(angle) * distance
        const rot = (Math.random() - 0.5) * 500
        const size = 14 + Math.random() * 18
        const duration = 2.5 + Math.random() * 1.5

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
      }, i * 50)
    }
  }, 400)

  // Cleanup overlay
  setTimeout(() => overlay.remove(), 6000)
}

// Fire the bloom burst!
launchBloomBurst()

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
  constructor() {
    this.reset()
  }

  reset() {
    this.x = Math.random() * canvas.width
    this.y = canvas.height + 20
    this.size = Math.random() * 14 + 6
    this.speedY = Math.random() * 0.8 + 0.3
    this.speedX = (Math.random() - 0.5) * 0.4
    this.opacity = Math.random() * 0.3 + 0.1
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
  hearts.forEach(h => {
    h.update()
    h.draw()
  })
  requestAnimationFrame(animateHearts)
}
animateHearts()

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0
      setTimeout(() => {
        entry.target.classList.add('visible')
      }, parseInt(delay))
    }
  })
}, { threshold: 0.15 })

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el))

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

// ===== AUTO-FALLING PARTICLES (works on all devices) =====
const autoParticles = ['💖', '🌸', '✨', '💕', '❤️', '🩷', '💗', '🌹', '⭐', '💘', '🪻', '🌷']

function spawnAutoParticle() {
  const particle = document.createElement('div')
  particle.className = 'auto-particle'
  particle.textContent = autoParticles[Math.floor(Math.random() * autoParticles.length)]
  particle.style.left = Math.random() * 100 + 'vw'
  particle.style.fontSize = (Math.random() * 16 + 10) + 'px'

  const duration = Math.random() * 4 + 5 // 5-9 seconds
  particle.style.animationDuration = duration + 's'

  // random sway direction via custom property
  const sway = (Math.random() - 0.5) * 80
  particle.style.setProperty('--sway', sway + 'px')

  document.body.appendChild(particle)
  setTimeout(() => particle.remove(), duration * 1000 + 100)
}

// Spawn particles at intervals — more on desktop, lighter on mobile
const isMobile = window.matchMedia('(max-width: 768px)').matches
const spawnInterval = isMobile ? 600 : 350
setInterval(spawnAutoParticle, spawnInterval)

// spawn a burst of particles on load for a wow effect
for (let i = 0; i < 8; i++) {
  setTimeout(spawnAutoParticle, i * 200)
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

// ===== MOBILE TAP BURST (same as click but for touch) =====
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
