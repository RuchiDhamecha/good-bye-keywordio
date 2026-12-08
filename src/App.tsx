import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import './App.css'
import logo from './assets/keywordio-logo-white.png'
import {
  TENURE,
  dialogues,
  goodbyeMemes,
  heroPhoto,
  byePhoto,
  photoOf,
  imageByKey,
  tellOf,
  people,
  photos,
  videos,
} from './data'

/* ---------- helpers ---------- */

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${shown ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function Title({ note, children }: { note: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="title">
        <h2>{children}</h2>
        <span className="hand note">
          <svg viewBox="0 0 40 40" aria-hidden>
            <path d="M3 30 C14 8 28 8 36 14 M36 14 L27 12 M36 14 L33 23" />
          </svg>
          {note}
        </span>
      </div>
    </Reveal>
  )
}

const FLOATERS = ['👋', '💜', '🎉', '✨', '🥹', '🍱', '😂', '☕', '📸']

function Floaters() {
  return (
    <div className="floaters" aria-hidden>
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 61 + 7) % 100}%`,
            animationDuration: `${16 + ((i * 7) % 14)}s`,
            animationDelay: `${-((i * 5) % 16)}s`,
            fontSize: `${18 + ((i * 5) % 20)}px`,
          }}
        >
          {FLOATERS[i % FLOATERS.length]}
        </span>
      ))}
    </div>
  )
}

function useTyping(words: string[]) {
  const [text, setText] = useState('')
  useEffect(() => {
    let w = 0
    let c = 0
    let del = false
    let t: number
    const tick = () => {
      const word = words[w]
      c += del ? -1 : 1
      setText(word.slice(0, c))
      let wait = del ? 40 : 90
      if (!del && c === word.length) {
        del = true
        wait = 1400
      } else if (del && c === 0) {
        del = false
        w = (w + 1) % words.length
        wait = 300
      }
      t = window.setTimeout(tick, wait)
    }
    t = window.setTimeout(tick, 500)
    return () => window.clearTimeout(t)
  }, [words])
  return text
}

function launchConfetti() {
  const colors = ['#8a63ff', '#ff6fae', '#ffc43d', '#2bb3f3', '#19b36b', '#ff7a59']
  for (let i = 0; i < 110; i++) {
    const p = document.createElement('i')
    p.className = 'confetti'
    p.style.left = `${Math.random() * 100}vw`
    p.style.background = colors[i % colors.length]
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 300}px`)
    p.style.animationDuration = `${2.2 + Math.random() * 2.2}s`
    p.style.animationDelay = `${Math.random() * 0.6}s`
    document.body.appendChild(p)
    window.setTimeout(() => p.remove(), 5500)
  }
}

const tilt = (k: number) => `${(((k * 53) % 9) - 4) * 0.6}deg`

/* ---------- doodles & click stickers ---------- */

const DOODLES: Record<string, ReactNode> = {
  star: <path d="M20 3 L25 15 L38 16 L28 25 L31 38 L20 31 L9 38 L12 25 L2 16 L15 15 Z" />,
  heart: <path d="M20 35 C5 24 2 14 9 8 C14 4 19 7 20 12 C21 7 26 4 31 8 C38 14 35 24 20 35 Z" />,
  arrow: <path d="M3 30 C14 8 28 8 36 14 M36 14 L27 12 M36 14 L33 23" />,
  squiggle: <path d="M2 20 Q8 6 14 20 T26 20 T38 20" />,
  spark: <path d="M20 4 V16 M20 24 V36 M4 20 H16 M24 20 H36 M9 9 L16 16 M24 24 L31 31 M31 9 L24 16 M16 24 L9 31" />,
}

function Doodle({ kind, color = '#ff6fae', style }: { kind: keyof typeof DOODLES; color?: string; style: CSSProperties }) {
  return (
    <svg className="doodle" viewBox="0 0 40 40" style={style} aria-hidden fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {DOODLES[kind]}
    </svg>
  )
}

const STICKERS = ['⭐', '💜', '😂', '🥹', '🎉', 'thanks!', 'bye bye', 'miss you', '🍱', 'lol', '☕', '✨', 'ty ❤']

function ClickStickers() {
  const [items, setItems] = useState<{ id: number; x: number; y: number; t: string; r: number }[]>([])
  const n = useRef(0)
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a,button,input,video')) return
      const id = n.current++
      const t = STICKERS[id % STICKERS.length]
      setItems((v) => [...v.slice(-12), { id, x: e.clientX, y: e.clientY, t, r: Math.random() * 40 - 20 }])
      window.setTimeout(() => setItems((v) => v.filter((i) => i.id !== id)), 1600)
    }
    window.addEventListener('click', h)
    return () => window.removeEventListener('click', h)
  }, [])
  return (
    <>
      {items.map((i) => (
        <span key={i.id} className={`pop ${i.t.length > 2 ? 'hand txt' : ''}`} style={{ left: i.x, top: i.y, ['--r' as string]: `${i.r}deg` }}>
          {i.t}
        </span>
      ))}
    </>
  )
}

/* ---------- sections ---------- */

const TYPED = ['thank you ❤️', 'dhanyavaad 🙏', 'I will miss you 🥹', 'let\'s stay in touch 🤗']

function Hero() {
  const typed = useTyping(TYPED)
  return (
    <header className="hero">
      <div className="hero-text">
        <Doodle kind="spark" color="#ffc43d" style={{ position: 'absolute', top: -6, right: 30, width: 46 }} />
        <img className="logo" src={logo} alt="Keywordio" />
        <span className="pill">02 Sept 2024 – 09 Dec 2026 · {TENURE}</span>
        <h1>
          <span className="wave">👋</span> Bye bye,
          <br />
          <span className="grad">team.</span>
        </h1>
        <p className="typed">
          {typed}
          <b className="caret" />
        </p>
        <p className="lead">
          Company chhod rahi hoon, <strong>memories nahi.</strong> This page is my thank-you to
          everyone who made two years and three months (2 Sept 2024 – 9 Dec 2026) feel like home, the place where cubicles
          quietly became family. Leaving is weird, my heart is heavy, but it is full too. 🥹
        </p>
        <div className="hero-cta">
          <a className="btn" href="#people">Read what I wrote about you ↓</a>
          <button className="btn ghost" onClick={launchConfetti}>party!</button>
        </div>
      </div>
      <div className="hero-art">
        <div className="glow" />
        <Doodle kind="star" color="#ffc43d" style={{ position: 'absolute', top: '-2%', right: '8%', width: 60, animation: 'spin 9s linear infinite' }} />
        <Doodle kind="heart" style={{ position: 'absolute', bottom: '0%', left: '16%', width: 48, transform: 'rotate(-12deg)' }} />
        <div className="frame" style={{ ['--r' as string]: '3deg' }}>
          <span className="tape" />
          {heroPhoto && <img src={heroPhoto} alt="The team" />}
        </div>
        <span className="sticker s1 hand">thank you!!</span>
        <span className="sticker s2 hand">miss you 🥹</span>
      </div>
    </header>
  )
}

function Company() {
  return (
    <section className="section" id="company">
      <Title note="where it all happened">Keywordio &amp; AdHelp</Title>
      <Reveal>
        <div className="company">
          <p>
            <strong>Keywordio</strong> is a digital marketing company, and here we built{' '}
            <strong>AdHelp</strong>. I did not just write code here, I got to build something real,
            side by side with people I trusted. Every feature we shipped, every bug that ate our
            evenings, every launch we held our breath through, none of it felt like just work. It felt
            like ours.
          </p>
          <p>
            I walked in as a developer and I am walking out as a better version of myself, because of
            this product and the people behind it. AdHelp will always be a little piece of my heart,
            and I will always be proud to say I helped build it.
          </p>
        </div>
      </Reveal>
    </section>
  )
}

function Letter() {
  return (
    <section className="section alt" id="letter">
      <Title note="from me, to you">A note before I go</Title>
      <Reveal>
        <div className="letter">
          <p>
            Today is my last day at office, and it is such a strange, weird feeling. I had so many
            things I wanted to say to so many people. And here I am, crying while cleaning my desk,
            overthinking one last message, walking one last round of the floor like this place will
            stop existing the moment I leave. It's funny how cubicles slowly become home, and then
            one day you just pack your bag and go.
          </p>
          <p>
            I thought I would finally say everything today, all the things I kept inside for so
            long. But standing here now, none of it feels worth saying out loud. So maybe today is
            less about saying things, and more about letting them go, gently, with a full heart.
          </p>
          <p>
            Because when I look back, this place gave me so much. The best manager who actually stood
            up for me, the silly colleagues who somehow became my people, a ton of memories, and yeah,
            a little trauma too. I would not trade a single bit of it.
          </p>
          <p className="hand sign">
            Anyway, this is me on my last working day telling everyone, let's stay in touch. -Ruchi
          </p>
        </div>
      </Reveal>
    </section>
  )
}

function People() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = people.length
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n])

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(() => go(1), 7000)
    return () => window.clearInterval(t)
  }, [paused, go])

  const p = people[i]
  return (
    <section className="section" id="people">
      <Title note="you made this place home">A few words for each of you</Title>
      <Reveal>
        <div
          className="carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button className="nav" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <article key={i} className="pcard" style={{ ['--c' as string]: p.color }}>
            <div className="pimg">
              <div className={`frame sm ${photoOf(p) ? 'full' : ''}`} style={{ ['--r' as string]: tilt(i + 2) }}>
                <span className="tape" style={{ background: p.color }} />
                <img src={photoOf(p)} alt={p.name} />
              </div>
              {p.extra && imageByKey(p.extra) && (
                <div className="frame sm full extra">
                  <img src={imageByKey(p.extra)} alt={`${p.name} and me`} />
                </div>
              )}
              <span className="pemoji">{p.emoji}</span>
            </div>
            <div className="pbody">
              <span className="prole">{p.role}</span>
              <h3>{p.name}</h3>
              <p>{p.message} {tellOf(p.name)}</p>
              <span className="hand pcount">{i + 1} of {n}</span>
            </div>
          </article>
          <button className="nav" onClick={() => go(1)} aria-label="Next">›</button>
        </div>
        <div className="dots">
          {people.map((x, k) => (
            <button key={x.name} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={x.name} />
          ))}
        </div>
        <div className="chips">
          {people.map((x, k) => (
            <button key={x.name} className={`chip ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>
              {x.emoji} {x.name}
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

function Chat() {
  return (
    <section className="section alt" id="dialogues">
      <Title note="funny on the outside, emotional on the inside">Things I'll say on my last day</Title>
      <div className="chat">
        {dialogues.map((d, k) => (
          <Reveal key={k} delay={k * 60}>
            <div className={`bubble ${k % 2 ? 'right' : 'left'}`} style={{ ['--r' as string]: tilt(k + 1) }}>
              <small className="hand">{d.who}</small>
              {d.text}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Memes() {
  const [open, setOpen] = useState<{ src: string; video: boolean } | null>(null)
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open])
  return (
    <section className="section" id="memes">
      <Title note="obviously there are memes (click to open)">Bye-bye memes</Title>
      <div className="memes">
        {goodbyeMemes.map((m, k) => {
          const img = m.img ?? photos[(k * 3) % photos.length]?.src
          const media = m.video ?? img
          return (
          <Reveal key={k} delay={k * 80}>
            <figure
              className="meme"
              style={{ ['--r' as string]: tilt(k + 5) }}
              onClick={() => media && setOpen({ src: media, video: !!m.video })}
            >
              <figcaption className="top">{m.top}</figcaption>
              <div className="memeimg">
                {m.video ? (
                  <>
                    <video src={m.video} muted playsInline preload="metadata" />
                    <i className="play">▶</i>
                  </>
                ) : (
                  <img src={img} alt="" />
                )}
                <span>{m.emoji}</span>
              </div>
              <figcaption className="bottom">{m.bottom}</figcaption>
            </figure>
          </Reveal>
          )
        })}
      </div>
      {open && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          {open.video ? (
            <video src={open.src} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
          ) : (
            <img src={open.src} alt="" onClick={(e) => e.stopPropagation()} />
          )}
          <button className="x" onClick={() => setOpen(null)}>close</button>
        </div>
      )}
    </section>
  )
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => {
    if (open === null) return
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((v) => (v === null ? v : (v + 1) % photos.length))
      if (e.key === 'ArrowLeft') setOpen((v) => (v === null ? v : (v - 1 + photos.length) % photos.length))
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open])

  return (
    <section className="section alt wide" id="photos">
      <Title note="every frame is a little piece of my heart">The memory wall</Title>
      <div className="gallery">
        {photos.map((ph, k) => (
          <button key={k} className="ph" style={{ ['--r' as string]: tilt(k) }} onClick={() => setOpen(k)}>
            <img src={ph.src} alt={ph.title} loading="lazy" />
            <span className="hand">{ph.title}</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <img src={photos[open].src} alt={photos[open].title} onClick={(e) => e.stopPropagation()} />
          <button className="x" onClick={() => setOpen(null)}>close</button>
        </div>
      )}
    </section>
  )
}

function Videos() {
  return (
    <section className="section" id="videos">
      <Title note="press play, relive it with me">Moving pictures</Title>
      <div className="videos">
        {videos.map((v, k) => (
          <Reveal key={k} delay={k * 60}>
            <div className="vid" style={{ ['--r' as string]: tilt(k + 1) }}>
              <video src={v.src} controls playsInline preload="metadata" />
              <p className="hand">{v.title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Strip() {
  const row = photos.filter((p) => p.title !== 'The whole Keywordio family')
  return (
    <div className="strip" aria-label="Team photos">
      <div className="strip-track">
        {[...row, ...row].map((p, k) => (
          <img key={k} src={p.src} alt={p.title} style={{ ['--r' as string]: tilt(k) }} />
        ))}
      </div>
    </div>
  )
}

function Finale() {
  return (
    <footer className="finale">
      <Reveal>
        <h2>Thank you, everyone.</h2>
        <p>
          I am not saying goodbye. I am just letting go, with a full heart. 💜
        </p>
        <div className="card withpic">
          {byePhoto && <img className="byepic" src={byePhoto} alt="Bye!" />}
          <div className="cinfo">
            <span className="hand note plain">stay in touch</span>
            <h3>Ruchi Mahesh Dhamecha</h3>
            <p className="crole">Frontend Developer</p>
            <div className="clinks">
              <a href="https://www.linkedin.com/in/ruchi-dhamecha" target="_blank" rel="noreferrer">💼 LinkedIn</a>
              <a href="https://www.instagram.com/_ruchidhamecha38_?evlk=cmQ5M2hrYm02eWJz" target="_blank" rel="noreferrer">📷 Instagram</a>
              <a href="mailto:ruchimaheshdhamecha@gmail.com">✉️ ruchimaheshdhamecha@gmail.com</a>
              {/* <a href="tel:+918080772838">📞 8080772838</a> */}
            </div>
          </div>
        </div>
        <button className="btn big" onClick={launchConfetti}>one last confetti</button>
        <img className="logo foot" src={logo} alt="Keywordio" />
        <p className="hand bye">bye bye, see you around! 💜</p>
      </Reveal>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Floaters />
      <ClickStickers />
      <nav className="nav-top">
        <a href="#company">Keywordio</a>
        <a href="#letter">Note</a>
        <a href="#people">People</a>
        <a href="#photos">Photos</a>
        <a href="#videos">Videos</a>
      </nav>
      <Hero />
      <Strip />
      <Company />
      <Letter />
      <People />
      <Chat />
      <Memes />
      <Gallery />
      <Videos />
      <Finale />
    </>
  )
}
