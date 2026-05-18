'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { ANSWER_COLORS, ANSWER_ICONS } from '@/lib/utils'

const QUESTION_TYPES = ['multiple_choice','true_false','fill_blank','poll','open_ended']

interface Option { text: string; correct: boolean }
interface Question { id: number; text: string; type: string; options: Option[]; time: number; points: number; difficulty: string }

const defaultOptions: Option[] = [
  { text: '', correct: true },
  { text: '', correct: false },
  { text: '', correct: false },
  { text: '', correct: false },
]

export default function CreatePage() {
  const [title, setTitle] = useState('Untitled Quiz')
  const [questions, setQuestions] = useState<Question[]>([
    { id: 1, text: '', type: 'multiple_choice', options: defaultOptions.map(o => ({ ...o })), time: 20, points: 1000, difficulty: 'medium' }
  ])
  const [activeQ, setActiveQ] = useState(0)
  const [saving, setSaving] = useState(false)

  const q = questions[activeQ]

  function updateQ(field: keyof Question, value: unknown) {
    setQuestions(prev => prev.map((q, i) => i === activeQ ? { ...q, [field]: value } : q))
  }

  function updateOption(optIdx: number, field: keyof Option, value: unknown) {
    const opts = [...q.options]
    opts[optIdx] = { ...opts[optIdx], [field]: value }
    updateQ('options', opts)
  }

  function markCorrect(optIdx: number) {
    const opts = q.options.map((o, i) => ({ ...o, correct: i === optIdx }))
    updateQ('options', opts)
  }

  function addQuestion() {
    const newQ: Question = {
      id: Date.now(), text: '', type: 'multiple_choice',
      options: defaultOptions.map(o => ({ ...o })),
      time: 20, points: 1000, difficulty: 'medium'
    }
    setQuestions(prev => [...prev, newQ])
    setActiveQ(questions.length)
  }

  async function saveQuiz() {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    toast.success('✅ Quiz saved to library!')
  }

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-60px)]">
        {/* QUESTION SIDEBAR */}
        <aside className="w-[270px] bg-[#102570] flex flex-col overflow-hidden shrink-0">
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark text-sm">P</div>
              <span className="text-white/60 text-[12px]">Quiz Builder</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 px-1 mb-2">Questions</div>
            {questions.map((q, i) => (
              <div key={q.id} onClick={() => setActiveQ(i)}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer mb-1 border-2 transition-all ${i === activeQ ? 'bg-white/12 border-white/20' : 'border-transparent hover:bg-white/8'}`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[12px] font-bold shrink-0 ${i === activeQ ? 'bg-pinnacle-gold text-royal-dark' : q.text ? 'bg-green-500 text-white' : 'bg-white/15 text-white'}`}>
                  {q.text ? (i === activeQ ? i + 1 : '✓') : i + 1}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] text-white/75 truncate">{q.text || `Question ${i + 1}`}</div>
                  <div className="text-[11px] text-white/35">{q.type.replace('_', ' ')} · {q.time}s</div>
                </div>
              </div>
            ))}
            <button onClick={addQuestion}
              className="w-full mt-2 py-2.5 rounded-xl border-2 border-dashed border-pinnacle-gold/40 bg-pinnacle-gold/10 text-pinnacle-gold text-[13px] font-semibold hover:bg-pinnacle-gold/20 hover:border-pinnacle-gold transition-all">
              + Add Question
            </button>
            <div className="mt-4 text-[10px] font-bold uppercase tracking-widest text-white/40 px-1 mb-2">Settings</div>
            <button onClick={() => toast('⚙️ Quiz settings', { icon: '⚙️' })} className="flex items-center gap-2 w-full p-2.5 rounded-xl hover:bg-white/8 text-white/60 hover:text-white transition-all text-[13px]">
              <span>⚙️</span> Quiz Settings
            </button>
            <button onClick={() => toast('🔗 Share link copied!', { icon: '🔗' })} className="flex items-center gap-2 w-full p-2.5 rounded-xl hover:bg-white/8 text-white/60 hover:text-white transition-all text-[13px]">
              <span>🔗</span> Share / Publish
            </button>
          </div>
        </aside>

        {/* EDITOR */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* TOOLBAR */}
          <div className="bg-white border-b-2 border-gray-100 px-6 py-3 flex items-center gap-3">
            <input value={title} onChange={e => setTitle(e.target.value)}
              className="font-display font-bold text-[20px] text-gray-800 flex-1 border-none outline-none border-b-2 border-transparent focus:border-royal pb-0.5 transition-colors bg-transparent" />
            <div className="w-px h-7 bg-gray-200"/>
            <button onClick={() => toast('📋 Choose a template')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-[13px] font-semibold hover:border-royal hover:text-royal transition-all">📋 Templates</button>
            <button onClick={() => toast('🤖 AI generating questions...', { icon: '🤖' })} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-[13px] font-semibold hover:border-royal hover:text-royal transition-all">🤖 AI Generate</button>
            <button onClick={() => toast('📥 Import from Excel/PDF')} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-[13px] font-semibold hover:border-royal hover:text-royal transition-all">📥 Import</button>
            <div className="w-px h-7 bg-gray-200"/>
            <button onClick={saveQuiz} disabled={saving} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-[13px] font-semibold hover:border-royal hover:text-royal transition-all disabled:opacity-60">
              {saving ? '⏳ Saving...' : '💾 Save'}
            </button>
            <Link href="/play" className="btn-danger text-[13px] py-2 px-3">🎮 Host Live</Link>
            <Link href="/assign" className="btn-primary text-[13px] py-2 px-3">📤 Assign</Link>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* QUESTION EDITOR */}
            <div className="flex-1 p-8 overflow-y-auto bg-gray-50">
              <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-gray-100 overflow-hidden shadow-sm">
                {/* TYPE BAR */}
                <div className="bg-royal px-5 py-3.5 flex items-center gap-3">
                  <select value={q.type} onChange={e => updateQ('type', e.target.value)}
                    className="bg-white/15 border border-white/25 text-white text-[13px] font-semibold px-3 py-1.5 rounded-lg outline-none cursor-pointer">
                    {QUESTION_TYPES.map(t => <option key={t} value={t} className="text-gray-800">{t.replace('_', ' ')}</option>)}
                  </select>
                  <div className="flex gap-1.5 ml-auto">
                    {['Single Answer','Multi-Answer','Image'].map(t => (
                      <button key={t} className="px-3 py-1 rounded-lg text-[12px] font-semibold text-white/60 hover:bg-white/15 hover:text-white transition-all">{t}</button>
                    ))}
                  </div>
                </div>

                {/* BODY */}
                <div className="p-7">
                  <textarea value={q.text} onChange={e => updateQ('text', e.target.value)}
                    placeholder="Type your question here..."
                    className="w-full min-h-[80px] text-[18px] font-semibold border-2 border-dashed border-gray-200 rounded-xl p-4 resize-none outline-none focus:border-royal focus:bg-white bg-gray-50 transition-all leading-relaxed"
                  />
                  <div className="flex gap-2 my-3">
                    {['🖼️ Image','🎵 Audio','📹 Video','🔢 Formula'].map(m => (
                      <button key={m} onClick={() => toast(`${m} upload coming soon`)}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-semibold hover:border-royal hover:text-royal transition-all">{m}</button>
                    ))}
                  </div>

                  {/* ANSWER OPTIONS */}
                  {q.type === 'multiple_choice' && (
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {q.options.map((opt, i) => (
                        <div key={i} className={`rounded-xl p-4 flex items-center gap-2.5 border-2 ${opt.correct ? 'outline outline-2 outline-green-500' : 'border-transparent'}`}
                          style={{ background: ANSWER_COLORS[i] }}>
                          <div className="w-7 h-7 rounded-lg bg-black/20 flex items-center justify-center text-[13px] font-bold text-white shrink-0">{ANSWER_ICONS[i]}</div>
                          <input value={opt.text} onChange={e => updateOption(i, 'text', e.target.value)}
                            placeholder={`Answer ${String.fromCharCode(65 + i)}...`}
                            className="flex-1 bg-transparent border-none outline-none text-white font-semibold text-[14px] placeholder:text-white/60"
                          />
                          <button onClick={() => markCorrect(i)}
                            className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] transition-all ${opt.correct ? 'bg-green-400' : 'bg-white/20 hover:bg-white/30'}`}>
                            ✓
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {q.type === 'true_false' && (
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {[{ text:'True', color:'#2ecc71', icon:'✓' }, { text:'False', color:'#e74c3c', icon:'✗' }].map(opt => (
                        <div key={opt.text} className="rounded-xl p-5 flex items-center justify-center gap-2 cursor-pointer"
                          style={{ background: opt.color }}>
                          <span className="text-white text-xl">{opt.icon}</span>
                          <span className="text-white font-bold text-lg">{opt.text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {q.type === 'fill_blank' && (
                    <div className="mt-4">
                      <input placeholder="Type the correct answer..." className="input" />
                    </div>
                  )}

                  {/* SETTINGS ROW */}
                  <div className="flex items-center gap-4 mt-5 pt-5 border-t border-gray-100">
                    <div>
                      <div className="label">Time Limit</div>
                      <select value={q.time} onChange={e => updateQ('time', Number(e.target.value))}
                        className="border-2 border-gray-200 rounded-lg px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-royal">
                        {[5,10,20,30,60].map(t => <option key={t} value={t}>{t} seconds</option>)}
                        <option value={0}>No limit</option>
                      </select>
                    </div>
                    <div>
                      <div className="label">Points</div>
                      <select value={q.points} onChange={e => updateQ('points', Number(e.target.value))}
                        className="border-2 border-gray-200 rounded-lg px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-royal">
                        <option value={0}>No points</option>
                        <option value={1000}>Standard (1000)</option>
                        <option value={2000}>Double (2000)</option>
                      </select>
                    </div>
                    <div>
                      <div className="label">Difficulty</div>
                      <select value={q.difficulty} onChange={e => updateQ('difficulty', e.target.value)}
                        className="border-2 border-gray-200 rounded-lg px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-royal">
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                    <div className="ml-auto bg-pinnacle-gold text-royal-dark rounded-lg px-3 py-1.5 text-[12px] font-bold flex items-center gap-1.5">⭐ {q.points} pts</div>
                  </div>
                </div>
              </div>

              {/* PREV / NEXT */}
              <div className="flex justify-center gap-3 mt-5">
                <button onClick={() => setActiveQ(Math.max(0, activeQ - 1))} disabled={activeQ === 0}
                  className="btn-outline disabled:opacity-40">← Previous</button>
                <button onClick={() => setActiveQ(Math.min(questions.length - 1, activeQ + 1))} disabled={activeQ === questions.length - 1}
                  className="btn-primary disabled:opacity-40">Next →</button>
              </div>
            </div>

            {/* PREVIEW */}
            <div className="w-[280px] bg-[#102570] p-5 overflow-y-auto shrink-0">
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3">Live Preview</div>
              <div className="bg-royal rounded-2xl overflow-hidden shadow-xl">
                <div className="bg-black/20 px-4 py-2.5 flex justify-between items-center">
                  <div className="font-mono text-[14px] font-bold text-pinnacle-gold tracking-[4px]">847291</div>
                  <div className="font-mono text-[20px] font-black text-white">{q.time}</div>
                </div>
                <div className="p-4 text-white font-semibold text-[13px] leading-snug min-h-[60px]">{q.text || 'Your question preview...'}</div>
                <div className="grid grid-cols-2 gap-2 px-3 pb-4">
                  {q.type === 'multiple_choice' && q.options.map((opt, i) => (
                    <div key={i} className="rounded-lg py-2 px-2 text-[11px] font-semibold text-white text-center" style={{ background: ANSWER_COLORS[i] }}>
                      {ANSWER_ICONS[i]} {opt.text || `Opt ${String.fromCharCode(65+i)}`}
                    </div>
                  ))}
                  {q.type === 'true_false' && (
                    <>
                      <div className="rounded-lg py-2 px-2 text-[11px] font-semibold text-white text-center bg-green-500">✓ True</div>
                      <div className="rounded-lg py-2 px-2 text-[11px] font-semibold text-white text-center bg-red-500">✗ False</div>
                    </>
                  )}
                </div>
              </div>
              <div className="mt-4 bg-white/8 rounded-xl p-4">
                <div className="text-white/50 text-[12px] space-y-1">
                  <div>{questions.length} question{questions.length !== 1 ? 's' : ''}</div>
                  <div>Total: ~{questions.reduce((a, q) => a + q.time, 0)}s</div>
                  <div>Max Points: {questions.reduce((a, q) => a + q.points, 0).toLocaleString()}</div>
                </div>
              </div>
              <Link href="/play" className="block w-full mt-3 py-2.5 rounded-xl border-2 border-dashed border-pinnacle-gold/40 bg-pinnacle-gold/10 text-pinnacle-gold text-[13px] font-semibold text-center hover:bg-pinnacle-gold/20 transition-all">
                🎮 Preview Game
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
