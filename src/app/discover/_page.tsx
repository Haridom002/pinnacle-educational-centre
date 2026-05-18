'use client'

import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { useState } from 'react'

const QUIZZES = [
  { emoji:'📐', title:'Pythagoras Theorem', meta:'Maths · JHS 3 · Mr. Owusu', rating:'⭐ 4.8', qs:10, bg:'linear-gradient(135deg,#1a3a8f,#2550c8)', subject:'Mathematics' },
  { emoji:'🔬', title:'Cell Biology Basics', meta:'Science · JHS 2 · Mrs. Asante', rating:'⭐ 4.6', qs:15, bg:'linear-gradient(135deg,#18a860,#0d7a47)', subject:'Science' },
  { emoji:'🗺️', title:'Ghana History Quiz', meta:'Social Studies · JHS 1 · Mr. Mensah', rating:'⭐ 4.9', qs:12, bg:'linear-gradient(135deg,#c0181e,#8f0f13)', subject:'Social Studies' },
  { emoji:'🔤', title:'English Grammar: Tenses', meta:'English · JHS 2 · Mrs. Boateng', rating:'⭐ 4.7', qs:8, bg:'linear-gradient(135deg,#7c3aed,#5b21b6)', subject:'English' },
  { emoji:'🙏', title:'R.M.E: Religious Values', meta:'R.M.E · JHS 1 · Mr. Amponsah', rating:'⭐ 4.5', qs:20, bg:'linear-gradient(135deg,#f4b942,#d4960e)', subject:'R.M.E' },
  { emoji:'💻', title:'ICT: Internet Safety', meta:'ICT · JHS 3 · Mr. Darko', rating:'⭐ 4.8', qs:14, bg:'linear-gradient(135deg,#0891b2,#065f80)', subject:'ICT' },
  { emoji:'🇫🇷', title:'French: Greetings', meta:'French · JHS 2 · Mrs. Quaye', rating:'⭐ 4.4', qs:10, bg:'linear-gradient(135deg,#1a3a8f,#c0181e)', subject:'French' },
  { emoji:'🎨', title:'Creative Arts: Colour Theory', meta:'Creative Arts · JHS 1', rating:'⭐ 4.3', qs:8, bg:'linear-gradient(135deg,#18a860,#f4b942)', subject:'Creative Arts' },
  { emoji:'🌍', title:'Geography of Ghana', meta:'Social Studies · JHS 3', rating:'⭐ 4.6', qs:16, bg:'linear-gradient(135deg,#c0181e,#7c3aed)', subject:'Social Studies' },
]

const FILTERS = ['All Subjects','Mathematics','Science','English','Social Studies','R.M.E','ICT','French','JHS 1','JHS 2','JHS 3']

export default function DiscoverPage() {
  const [filter, setFilter] = useState('All Subjects')
  const filtered = filter === 'All Subjects' ? QUIZZES : QUIZZES.filter(q => q.subject === filter || q.meta.includes(filter))

  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Browse By', items:[
              { label:'Popular', icon:'🔥' },
              { label:'New', icon:'🆕' },
              { label:'Top Rated', icon:'⭐' },
            ]},
            { label:'Subjects', items:[
              { label:'Mathematics', icon:'📐' },
              { label:'Science', icon:'🔬' },
              { label:'English', icon:'📚' },
              { label:'Social Studies', icon:'🗺️' },
              { label:'R.M.E', icon:'🙏' },
              { label:'ICT', icon:'💻' },
              { label:'French', icon:'🇫🇷' },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <div key={item.label} onClick={() => setFilter(item.label)}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] cursor-pointer transition-all ${filter === item.label ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>{item.label}
                </div>
              ))}
            </div>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="mb-6">
            <h1 className="font-display text-[26px] font-bold text-gray-800">Discover Quizzes</h1>
            <div className="text-[14px] text-gray-500 mt-1">Pinnacle's shared quiz library · Curriculum-aligned content</div>
          </div>
          <div className="flex gap-2 flex-wrap mb-6">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full border-2 text-[13px] font-semibold cursor-pointer transition-all ${filter === f ? 'bg-royal text-white border-royal' : 'bg-white text-gray-500 border-gray-200 hover:border-royal hover:text-royal'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-5">
            {filtered.map(q => (
              <div key={q.title} className="card overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group">
                <div className="h-28 flex items-center justify-center text-5xl relative" style={{ background: q.bg }}>
                  {q.emoji}
                  <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[11px] font-bold px-2 py-0.5 rounded-md">{q.qs} Qs</div>
                </div>
                <div className="p-4">
                  <div className="font-bold text-[15px] mb-1">{q.title}</div>
                  <div className="text-[12px] text-gray-400 mb-3">{q.meta} · {q.rating}</div>
                  <div className="flex gap-2">
                    <button onClick={() => toast.success('📋 Quiz duplicated to your library!')}
                      className="flex-1 py-2 rounded-lg border-2 border-gray-200 text-[12px] font-semibold hover:border-royal hover:text-royal transition-all">
                      Duplicate
                    </button>
                    <Link href="/play" className="flex-1 py-2 rounded-lg bg-royal text-white text-[12px] font-semibold text-center hover:bg-royal-light transition-all">
                      ▶ Host
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
