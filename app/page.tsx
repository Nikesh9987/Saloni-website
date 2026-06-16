'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { QUESTIONS, type Question } from '@/lib/questions'

// ── Types ──────────────────────────────────────────────────────────────────
type Screen =
  | 'landing'
  | 'intro'
  | `q${number}`
  | 'loading'
  | 'result'
  | 'secret'

interface ResultData {
  emoji: string
  title: string
  badge: string
  desc: string
  nikeshMessage: string
  average: number
  tier: number
}

// ── Petal Component ────────────────────────────────────────────────────────
function Petals() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left:     `${Math.random() * 100}%`,
    duration: `${4 + Math.random() * 6}s`,
    delay:    `${Math.random() * 8}s`,
    size:     `${10 + Math.random() * 8}px`,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal absolute"
          style={{
            left:              p.left,
            top:               '-20px',
            width:             p.size,
            height:            p.size,
            animationDuration: p.duration,
            animationDelay:    p.delay,
          }}
        />
      ))}
    </div>
  )
}

// ── Confetti ───────────────────────────────────────────────────────────────
function spawnConfetti() {
  const colors = ['#ff85bb', '#ffadd1', '#c94f84', '#fff', '#ff69b4', '#ffc0cb', '#e8679e']
  for (let i = 0; i < 55; i++) {
    setTimeout(() => {
      const el = document.createElement('div')
      const isRound = Math.random() > 0.5
      el.style.cssText = `
        position:fixed;width:${6 + Math.random() * 6}px;height:${6 + Math.random() * 6}px;
        left:${Math.random() * 100}vw;top:-10px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:${isRound ? '50%' : '2px'};
        pointer-events:none;z-index:200;
        animation:confettiDrop ${2 + Math.random() * 2}s ease-in forwards;
      `
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 4200)
    }, i * 55)
  }
}

function spawnHeart(x: number, y: number) {
  const items = ['💕', '🌹', '✨', '💖', '🌸', '🩷']
  const el = document.createElement('div')
  el.style.cssText = `
    position:fixed;left:${x}px;top:${y}px;font-size:1.3rem;
    pointer-events:none;z-index:500;
    animation:heartRise 1.4s ease-out forwards;
  `
  el.textContent = items[Math.floor(Math.random() * items.length)]
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 1500)
}

// ── Progress Bar ───────────────────────────────────────────────────────────
function ProgressBar({ pct }: { pct: number }) {
  return (
    <div className="progress-track mb-5">
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

// ── Nav Dots ───────────────────────────────────────────────────────────────
function NavDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex gap-1.5 justify-center my-4">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className={`nav-dot${i === current ? ' active' : ''}`} />
      ))}
    </div>
  )
}

// ── Typewriter ─────────────────────────────────────────────────────────────
function Typewriter({ onDone }: { onDone: () => void }) {
  const lines = [
    'Some connections feel different…',
    'This one might be one of those ✨',
    'A tiny corner, made with care, made for you 🌹',
    'Just answer honestly. No pressure. Just you.',
  ]
  const [text, setText] = useState('')
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return
    if (lineIdx >= lines.length) { setDone(true); onDone(); return }
    if (charIdx < lines[lineIdx].length) {
      const t = setTimeout(() => {
        setText((prev) => prev + lines[lineIdx][charIdx])
        setCharIdx((c) => c + 1)
      }, 48)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setText((prev) => prev + '\n')
        setLineIdx((l) => l + 1)
        setCharIdx(0)
      }, 550)
      return () => clearTimeout(t)
    }
  }, [charIdx, lineIdx, done]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <p
      className={`typewriter-cursor font-playfair text-xl md:text-2xl leading-relaxed text-[var(--text-dark)] whitespace-pre-line min-h-[6rem]${done ? '' : ''}`}
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {text}
    </p>
  )
}

// ── Choice Question ────────────────────────────────────────────────────────
function ChoiceQuestion({
  q, answer, onSelect,
}: {
  q: Question
  answer?: number
  onSelect: (score: number, e: React.MouseEvent) => void
}) {
  return (
    <div className="flex flex-col gap-2.5 mt-1">
      {q.options!.map((opt, i) => (
        <button
          key={i}
          className={`choice-card${answer === opt.score && answer !== undefined ? ' selected' : ''}`}
          onClick={(e) => onSelect(opt.score, e)}
        >
          <span style={{ fontSize: '1.3rem' }}>{opt.emoji}</span>
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  )
}

// ── Food Question ──────────────────────────────────────────────────────────
function FoodQuestion({
  q, answer, onSelect,
}: {
  q: Question
  answer?: number
  onSelect: (score: number, e: React.MouseEvent) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5 mt-2">
      {q.options!.map((opt, i) => (
        <button
          key={i}
          className={`food-card${answer === opt.score && answer !== undefined ? ' selected' : ''}`}
          onClick={(e) => onSelect(opt.score, e)}
        >
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.4rem' }}>{opt.emoji}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-dark)' }}>{opt.label}</span>
        </button>
      ))}
    </div>
  )
}

// ── Slider Question ────────────────────────────────────────────────────────
const STARS = ['', '⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐', '⭐⭐⭐⭐⭐']
function SliderQuestion({
  q, value, onChange,
}: {
  q: Question
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className="mt-4">
      <input
        type="range"
        min={1} max={5} step={1}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="pink-slider"
      />
      <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--pink-400)' }}>
        <span>{q.sliderLabels![0]}</span>
        <span>{q.sliderLabels![1]}</span>
        <span>{q.sliderLabels![2]}</span>
      </div>
      <div className="text-center text-2xl font-medium mt-2" style={{ color: 'var(--pink-500)' }}>
        {STARS[value]}
      </div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function Home() {
  const [screen, setScreen]     = useState<Screen>('landing')
  const [answers, setAnswers]   = useState<Record<number, number | string>>({})
  const [sliders, setSliders]   = useState<Record<number, number>>({ 2: 3, 8: 3 })
  const [finalWord, setFinalWord] = useState('')
  const [typewriterDone, setTypewriterDone] = useState(false)
  const [result, setResult]     = useState<ResultData | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [musicOn, setMusicOn]   = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Music toggle
  useEffect(() => {
    if (!audioRef.current) return
    if (musicOn) audioRef.current.play().catch(() => {})
    else audioRef.current.pause()
  }, [musicOn])

  const goTo = useCallback((s: Screen) => {
    setScreen(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleChoice = (qId: number, score: number, e: React.MouseEvent) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }))
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    spawnHeart(rect.left + rect.width / 2, rect.top)
  }

  const nextQuestion = (currentId: number) => {
    const idx = QUESTIONS.findIndex((q) => q.id === currentId)
    if (idx < QUESTIONS.length - 1) {
      const nextId = QUESTIONS[idx + 1].id
      // Save slider if current is slider
      const curr = QUESTIONS[idx]
      if (curr.type === 'slider') {
        setAnswers((prev) => ({ ...prev, [currentId]: sliders[currentId] ?? 3 }))
      }
      goTo(`q${nextId}`)
    }
  }

  const submitAll = async () => {
    const finalAnswers = { ...answers, 10: finalWord || 'Speechless' }
    setSubmitting(true)
    goTo('loading')

    try {
      const res = await fetch('/api/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ answers: finalAnswers }),
      })
      const data = await res.json()
      if (data.result) setResult(data.result)
    } catch (err) {
      console.error('Submit error:', err)
      // Fallback client-side scoring
      import('@/lib/questions').then(({ calculateScore }) => {
        const r = calculateScore(finalAnswers)
        setResult(r)
      })
    }

    setTimeout(() => {
      setSubmitting(false)
      goTo('result')
    }, 3000)
  }

  const goToSecret = () => {
    spawnConfetti()
    setTimeout(() => goTo('secret'), 700)
  }

  // ── Render screens ─────────────────────────────────────────────────────

  const glassCard = 'glass-card p-8 md:p-10 w-full max-w-lg mx-auto relative z-10 animate-[fadeIn_0.7s_ease]'

  return (
    <>
      <style>{`
        @keyframes heartRise {
          0%   { transform:translateY(0) scale(0.5) rotate(-10deg); opacity:1; }
          100% { transform:translateY(-130px) scale(1.4) rotate(10deg); opacity:0; }
        }
        @keyframes confettiDrop {
          0%   { transform:translateY(-20px) rotate(0deg); opacity:1; }
          100% { transform:translateY(100vh) rotate(720deg); opacity:0; }
        }
        @keyframes fadeIn {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
      `}</style>

      <Petals />

      {/* Music toggle */}
      <button
        onClick={() => setMusicOn((m) => !m)}
        className="fixed top-4 right-4 z-50 flex items-center gap-1.5 px-3 py-2 text-sm rounded-full"
        style={{
          background: musicOn ? 'rgba(255,180,210,0.7)' : 'var(--glass)',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'blur(10px)',
          color: 'var(--pink-500)',
          cursor: 'pointer',
        }}
      >
        🎵 {musicOn ? 'Music On' : 'Music Off'}
      </button>

      {/* Background music — user must supply their own mp3 in /public/music/romantic.mp3 */}
      <audio ref={audioRef} loop src="/music/romantic.mp3" />

      {/* ── LANDING ── */}
      {screen === 'landing' && (
        <div className="min-h-screen flex items-center justify-center px-4 py-10">
          <div className={glassCard} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>🌹</div>
            <h1
              className="text-4xl md:text-5xl"
              style={{ fontFamily: "'Playfair Display',serif", color: 'var(--pink-500)' }}
            >
              Hey Saloni…
            </h1>
            <p
              className="text-xl md:text-2xl mt-2"
              style={{
                fontFamily: "'Playfair Display',serif",
                fontStyle: 'italic',
                color: 'var(--pink-400)',
              }}
            >
              someone made a tiny cute corner just for you
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              A little something special, wrapped in pink, made with care — just for you.
              No rush, no pressure, just some cute moments ✨
            </p>
            <p className="mt-2 text-sm" style={{ color: 'var(--pink-400)' }}>
              ~5 minutes • Very cute • 100% for you 💕
            </p>
            <button className="btn-primary mt-6" onClick={() => goTo('intro')}>
              Start the cute journey ✨
            </button>
            <p className="mt-3 text-xs" style={{ color: 'var(--pink-400)' }}>
              Tap and see what's inside 💌
            </p>
          </div>
        </div>
      )}

      {/* ── INTRO / TYPEWRITER ── */}
      {screen === 'intro' && (
        <div className="min-h-screen flex items-center justify-center px-4 py-10">
          <div className={glassCard} style={{ textAlign: 'center' }}>
            <Typewriter onDone={() => setTypewriterDone(true)} />
            <p className="mt-5 leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              This is just a sweet little space, made to understand what feels right ❤️
            </p>
            {typewriterDone && (
              <button className="btn-primary mt-6" onClick={() => goTo('q1')}>
                I'm ready 💕
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── QUESTIONS ── */}
      {QUESTIONS.map((q, idx) => {
        if (screen !== `q${q.id}`) return null
        const pct = Math.round(((idx + 1) / QUESTIONS.length) * 100)
        const isLast = idx === QUESTIONS.length - 1

        return (
          <div key={q.id} className="min-h-screen flex items-center justify-center px-4 py-10">
            <div className={glassCard}>
              <ProgressBar pct={pct} />
              <p className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: 'var(--pink-400)' }}>
                {q.label}
              </p>
              <h2
                className="text-lg md:text-xl leading-relaxed mb-5"
                style={{ fontFamily: "'Playfair Display',serif", color: 'var(--text-dark)' }}
              >
                {q.text}
              </h2>

              {q.type === 'choice' && (
                <ChoiceQuestion
                  q={q}
                  answer={answers[q.id] as number | undefined}
                  onSelect={(score, e) => handleChoice(q.id, score, e)}
                />
              )}

              {q.type === 'food' && (
                <FoodQuestion
                  q={q}
                  answer={answers[q.id] as number | undefined}
                  onSelect={(score, e) => handleChoice(q.id, score, e)}
                />
              )}

              {q.type === 'slider' && (
                <SliderQuestion
                  q={q}
                  value={sliders[q.id] ?? 3}
                  onChange={(v) => setSliders((s) => ({ ...s, [q.id]: v }))}
                />
              )}

              {q.type === 'text' && (
                <>
                  <input
                    className="pink-input mt-2"
                    type="text"
                    placeholder="Bas ek word… 🌸"
                    maxLength={30}
                    value={finalWord}
                    onChange={(e) => setFinalWord(e.target.value)}
                  />
                  <p className="text-xs text-center mt-2" style={{ color: 'var(--pink-400)' }}>
                    Koi galat jawab nahi hota 💕
                  </p>
                </>
              )}

              <NavDots total={QUESTIONS.length} current={idx} />

              {isLast ? (
                <button className="btn-primary w-full mt-2" onClick={submitAll}>
                  See the magic ✨
                </button>
              ) : (
                <button
                  className="btn-primary w-full mt-2"
                  onClick={() => nextQuestion(q.id)}
                >
                  Next 🌸
                </button>
              )}
            </div>
          </div>
        )
      })}

      {/* ── LOADING ── */}
      {screen === 'loading' && (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className={glassCard} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem', animation: 'pulse 1.5s ease-in-out infinite' }}>
              🌹
            </div>
            <h2
              className="text-2xl"
              style={{ fontFamily: "'Playfair Display',serif", color: 'var(--pink-500)' }}
            >
              Reading the vibes…
            </h2>
            <p className="mt-2" style={{ color: 'var(--text-mid)' }}>
              Crafting something special just for you
            </p>
            <div className="flex justify-center mt-5 gap-1">
              <div className="loading-dot" />
              <div className="loading-dot" />
              <div className="loading-dot" />
            </div>
          </div>
        </div>
      )}

      {/* ── RESULT ── */}
      {screen === 'result' && result && (
        <div className="min-h-screen flex items-center justify-center px-4 py-10">
          <div className={glassCard} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '0.75rem', animation: 'pulse 2s ease-in-out infinite' }}>
              {result.emoji}
            </div>
            <h2
              className="text-2xl md:text-3xl mb-2"
              style={{ fontFamily: "'Playfair Display',serif", color: 'var(--pink-500)' }}
            >
              {result.title}
            </h2>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium my-2"
              style={{
                background: 'linear-gradient(135deg, var(--pink-100), var(--pink-200))',
                border: '1px solid var(--pink-300)',
                color: 'var(--pink-600)',
              }}
            >
              {result.badge}
            </span>
            <p className="mt-3 leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              {result.desc}
            </p>
            <button className="btn-primary mt-6" onClick={goToSecret}>
              Open your special surprise 💌
            </button>
          </div>
        </div>
      )}

      {/* ── SECRET PAGE ── */}
      {screen === 'secret' && (
        <div className="min-h-screen flex items-center justify-center px-4 py-10">
          <div className={glassCard}>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '2.5rem' }}>🌹</div>
              <h2
                className="text-2xl mt-2"
                style={{ fontFamily: "'Playfair Display',serif", color: 'var(--pink-500)' }}
              >
                Only for Saloni ❤️
              </h2>
            </div>

            <p
              className="text-lg leading-relaxed my-4"
              style={{
                fontFamily: "'Playfair Display',serif",
                fontStyle: 'italic',
                color: 'var(--text-mid)',
              }}
            >
              "Some people come into your life quietly, and before you know it, they've become
              your favourite part of ordinary days."
            </p>

            <p className="leading-relaxed" style={{ color: 'var(--text-mid)' }}>
              You're someone who values real feelings, deep moments, and genuine care. And that
              kind of person is rare and precious. 🌷
            </p>

            <p className="text-sm text-center mt-4" style={{ color: 'var(--pink-400)' }}>
              psst… emergency Doodhu break unlocked 🥛💕
            </p>

            {/* Nikesh's letter */}
            <div
              className="mt-5 p-5 rounded-2xl leading-relaxed text-sm"
              style={{
                background: 'linear-gradient(135deg,rgba(255,200,220,0.5),rgba(255,240,245,0.8))',
                border: '1px solid var(--pink-200)',
                color: 'var(--text-dark)',
                lineHeight: '1.85',
              }}
            >
              <p>Dear Saloni,</p>
              <br />
              <p>
                I wanted to create something that felt as special as the way you make ordinary
                moments feel extraordinary. There's a kind of warmth you carry that stays with
                people — quietly, gently, but deeply.
              </p>
              <br />
              <p>
                This little corner was built because some feelings deserve more than a text.
                Some connections deserve their own little world.
              </p>
              <br />
              <p>I hope this made you smile, even just a little 🌹</p>
              <p
                className="mt-3 text-base"
                style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: 'var(--pink-500)' }}
              >
                — Nikesh 💕
              </p>
            </div>

            <p className="text-center text-sm mt-5" style={{ color: 'var(--pink-400)' }}>
              Virtual puchee unlocked 😚💕
            </p>

            <button className="btn-ghost w-full mt-5" onClick={() => goTo('landing')}>
              💖 Back to the beginning
            </button>
          </div>
        </div>
      )}
    </>
  )
}
