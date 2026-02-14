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

// ===== SPARKLE CURSOR TRAIL =====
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
