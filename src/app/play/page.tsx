'use client'

import { useState, useEffect, useRef } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import toast from 'react-hot-toast'
import { ANSWER_COLORS, ANSWER_ICONS } from '@/lib/utils'

type GameState = 'join' | 'lobby' | 'playing' | 'answer_revealed' | 'results'

const DEMO_QUESTIONS = [
  {
    text: 'What is the formula for the Pythagorean theorem?',
    options: ['a² + b² = c²', 'a + b = c', 'a² - b² = c²', 'a × b = c'],
    correct: 0, time: 20
  },
  {
    text: 'What is the capital city of Ghana?',
    options: ['Kumasi', 'Accra', 'Tamale', 'Cape Coast'],
    correct: 1, time: 15
  },
  {
    text: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Vacuole'],
    correct: 2, time: 20
  },
]

const DEMO_PLAYERS = [
  { name: 'Abena K.', score: 4820 },
  { name: 'Kofi M.', score: 4640 },
  { name: 'Ama S.', score: 4500 },
  { name: 'Yaw B.', score: 4200 },
  { name: 'Akosua D.', score: 3980 },
  { name: 'Emmanuel T.', score: 3760 },
]

export default function PlayPage() {
  const [gameState, setGameState] = useState<GameState>('join')
  const [pin, setPin] = useState('')
  const [nickname, setNickname] = useState('')
  const [qIndex, setQIndex] = useState(0)
  const [timer, setTimer] = useState(20)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [players, setPlayers] = useState(DEMO_PLAYERS)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const q = DEMO_QUESTIONS[qIndex]

  function startTimer() {
    setTimer(q.time)
    clearInterval(timerRef.current!)
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) {
          clearInterval(timerRef.current!)
          setGameState('answer_revealed')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  useEffect(() => {
    if (gameState === 'playing') startTimer()
    return () => clearInterval(timerRef.current!)
  }, [gameState, qIndex])

  function joinGame() {
    if (pin.length < 4) { toast.error('Enter a valid Game PIN'); return }
    toast.success(`Joining game ${pin}...`)
    setGameState('lobby')
    setTimeout(() => setGameState('playing'), 1500)
  }

  function hostGame() {
    toast.success('🎮 Game started! PIN: 847291')
    setPin('847291')
    setGameState('playing')
  }

  function selectAnswer(idx: number) {
    if (selected !== null || gameState === 'answer_revealed') return
    setSelected(idx)
    clearInterval(timerRef.current!)
    const isCorrect = idx === q.correct
    const timeBonus = Math.max(0, timer)
    const pts = isCorrect ? Math.round(1000 * (0.5 + 0.5 * timeBonus / q.time)) : 0
    if (isCorrect) {
      setScore(s => s + pts)
      toast.success(`✅ Correct! +${pts} points`)
    } else {
      toast.error('❌ Wrong answer!')
    }
    setTimeout(() => setGameState('answer_revealed'), 500)
  }

  function nextQuestion() {
    setSelected(null)
    if (qIndex + 1 < DEMO_QUESTIONS.length) {
      setQIndex(i => i + 1)
      setGameState('playing')
    } else {
      setGameState('results')
    }
  }

  function resetGame() {
    setGameState('join')
    setPin('')
    setNickname('')
    setQIndex(0)
    setSelected(null)
    setScore(0)
  }

  // JOIN SCREEN
  if (gameState === 'join') return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2a7a] to-royal flex items-center justify-center px-4">
      <div className="text-center max-w-sm w-full">
        <div className="font-display font-black text-4xl text-pinnacle-gold mb-2">🏆 Pinnacle Play</div>
        <div className="text-white/60 text-[15px] mb-10">Join a live class game with your Game PIN</div>
        <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-3xl p-8">
          <div className="label text-white/60 mb-3 text-center">Enter Game PIN</div>
          <input value={pin} onChange={e => setPin(e.target.value.replace(/\D/g,'').slice(0,6))}
            placeholder="······" maxLength={6}
            className="w-full font-mono text-[36px] font-bold tracking-[12px] text-center py-4 px-4 bg-white/12 border-2 border-white/25 rounded-xl text-pinnacle-gold outline-none focus:border-pinnacle-gold placeholder:text-white/20 transition-colors"
          />
          <input value={nickname} onChange={e => setNickname(e.target.value)}
            placeholder="Your name or Student ID"
            className="w-full mt-4 px-4 py-3 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder:text-white/30 text-[14px] font-semibold outline-none focus:border-white/50 transition-colors"
          />
          <button onClick={joinGame}
            className="w-full mt-5 py-4 bg-crimson text-white font-bold text-[16px] rounded-xl hover:bg-crimson-light hover:-translate-y-0.5 transition-all shadow-lg shadow-crimson/40">
            Join Game →
          </button>
          <div className="mt-5 text-white/40 text-[13px]">
            Are you a teacher?{' '}
            <button onClick={hostGame} className="text-pinnacle-gold font-semibold hover:text-yellow-300 transition-colors">Host a game →</button>
          </div>
        </div>
        <div className="mt-5 text-white/30 text-[11px]">Powered by Pinnacle Educational Centre · Amrahia, Ghana</div>
      </div>
    </div>
  )

  // LOBBY
  if (gameState === 'lobby') return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2a7a] to-royal flex items-center justify-center">
      <div className="text-center">
        <div className="font-mono text-6xl font-bold text-pinnacle-gold tracking-[12px] mb-4">{pin || '847291'}</div>
        <div className="text-white/60 text-[16px] mb-8">Waiting for players to join...</div>
        <div className="flex justify-center gap-3 flex-wrap max-w-md">
          {DEMO_PLAYERS.map(p => (
            <div key={p.name} className="bg-white/10 rounded-full px-4 py-2 text-white font-semibold text-[13px]">{p.name}</div>
          ))}
        </div>
      </div>
    </div>
  )

  // GAME PLAYING
  if (gameState === 'playing' || gameState === 'answer_revealed') return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2a7a] to-royal flex flex-col">
      {/* HEADER */}
      <div className="flex items-center justify-between px-8 py-4 bg-black/25">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark">P</div>
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-wide">Game PIN</div>
            <div className="font-mono text-[18px] font-bold text-pinnacle-gold tracking-[4px]">{pin || '847291'}</div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-[11px] text-white/50 mb-1">Question {qIndex + 1} of {DEMO_QUESTIONS.length}</div>
          <div className="w-48 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-pinnacle-gold rounded-full transition-all" style={{ width: `${((qIndex + 1) / DEMO_QUESTIONS.length) * 100}%` }}/>
          </div>
        </div>
        <div className="text-center">
          <div className="text-[11px] text-white/40 mb-0.5">Time Left</div>
          <div className={`font-mono text-[36px] font-black transition-colors ${timer <= 5 ? 'text-red-400' : 'text-white'}`}>{timer}</div>
        </div>
        <button onClick={resetGame} className="border border-white/30 text-white px-3 py-1.5 rounded-lg text-[12px] font-semibold hover:bg-white/10 transition-all">✕ End</button>
      </div>

      {/* QUESTION */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
        <div className="text-white/60 text-[14px] font-semibold mb-3">Question {qIndex + 1}</div>
        <div className="font-display font-bold text-white text-center text-3xl lg:text-4xl max-w-2xl leading-snug mb-10">{q.text}</div>
        <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
          {q.options.map((opt, i) => {
            let extraClass = ''
            if (gameState === 'answer_revealed') {
              if (i === q.correct) extraClass = 'ring-4 ring-green-400 brightness-110'
              else if (i === selected && i !== q.correct) extraClass = 'opacity-50'
              else extraClass = 'opacity-40'
            }
            if (selected === i) extraClass += ' ring-4 ring-pinnacle-gold'
            return (
              <button key={i} onClick={() => selectAnswer(i)}
                className={`py-5 px-6 rounded-2xl text-white font-bold text-[16px] flex items-center gap-3 transition-all hover:-translate-y-1 hover:shadow-2xl ${extraClass} ${gameState === 'answer_revealed' && selected !== null ? 'cursor-default' : 'cursor-pointer'}`}
                style={{ background: ANSWER_COLORS[i], boxShadow: `0 4px 20px ${ANSWER_COLORS[i]}55` }}>
                <span className="text-2xl">{ANSWER_ICONS[i]}</span>
                {opt}
              </button>
            )
          })}
        </div>
        {gameState === 'answer_revealed' && (
          <button onClick={nextQuestion}
            className="mt-8 px-8 py-3 bg-pinnacle-gold text-royal-dark font-bold text-[15px] rounded-xl hover:brightness-110 transition-all">
            {qIndex + 1 < DEMO_QUESTIONS.length ? 'Next Question →' : 'See Results →'}
          </button>
        )}
      </div>

      {/* LEADERBOARD */}
      <div className="bg-black/30 px-6 py-3 flex items-center gap-3 overflow-x-auto">
        <div className="text-[10px] text-white/40 font-bold uppercase tracking-wide shrink-0">Live Rankings</div>
        {['🥇','🥈','🥉','4','5','6'].map((rank, i) => (
          <div key={i} className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 shrink-0">
            <span className="text-[12px] font-bold text-pinnacle-gold">{rank}</span>
            <span className="text-[13px] font-semibold text-white">{players[i]?.name}</span>
            <span className="text-[11px] text-white/50">{players[i]?.score.toLocaleString()} pts</span>
          </div>
        ))}
        <div className="ml-auto text-white/40 text-[13px] shrink-0">35 players</div>
      </div>
    </div>
  )

  // RESULTS
  if (gameState === 'results') return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2a7a] to-royal flex flex-col items-center justify-center px-4">
      <div className="font-display font-black text-5xl text-pinnacle-gold mb-3">🏆 Game Over!</div>
      <div className="text-white/70 text-[16px] mb-8">Your score: <span className="text-pinnacle-gold font-bold text-2xl">{score.toLocaleString()}</span> points</div>
      <div className="bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-3xl p-6 w-full max-w-sm mb-6">
        <div className="text-white/50 text-[11px] font-bold uppercase tracking-wide text-center mb-4">Final Leaderboard</div>
        {players.sort((a,b) => b.score - a.score).slice(0,5).map((p, i) => (
          <div key={p.name} className="flex items-center gap-3 py-2.5 border-b border-white/10 last:border-0">
            <div className="text-xl w-7 text-center">{['🥇','🥈','🥉','4','5'][i]}</div>
            <div className="flex-1 text-white font-semibold text-[14px]">{p.name}</div>
            <div className="text-pinnacle-gold font-bold text-[13px]">{p.score.toLocaleString()}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={resetGame} className="btn-gold px-6 py-3 text-[15px]">Play Again</button>
        <a href="/reports" className="btn-outline text-white border-white/30 px-6 py-3 text-[15px]">View Reports</a>
      </div>
    </div>
  )

  return null
}
