'use client'

import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'

const MY_QUIZZES = [
  { emoji:'📐', title:'Pythagoras Theorem', meta:'Maths · JHS 3 · Played 6×', qs:10, bg:'linear-gradient(135deg,#1a3a8f,#2550c8)' },
  { emoji:'🔬', title:'Cell Biology Basics', meta:'Science · JHS 2 · Played 3×', qs:15, bg:'linear-gradient(135deg,#18a860,#0d7a47)' },
  { emoji:'🔤', title:'English Grammar: Tenses', meta:'English · JHS 2 · Played 4×', qs:8, bg:'linear-gradient(135deg,#7c3aed,#5b21b6)' },
  { emoji:'🗺️', title:'Ghana History Quiz', meta:'Social Studies · JHS 1 · Played 2×', qs:12, bg:'linear-gradient(135deg,#c0181e,#8f0f13)' },
  { emoji:'💻', title:'ICT: Internet Safety', meta:'ICT · JHS 3 · Played 5×', qs:14, bg:'linear-gradient(135deg,#0891b2,#065f80)' },
  { emoji:'🙏', title:'R.M.E Values', meta:'R.M.E · JHS 1 · Played 1×', qs:20, bg:'linear-gradient(135deg,#f4b942,#d4960e)' },
]

export default function LibraryPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Library', items:[
              { label:'All Quizzes', icon:'📚', badge:'14', active:true },
              { label:'Favorites', icon:'⭐' },
              { label:'Assigned', icon:'📤' },
              { label:'Recent', icon:'🕐' },
            ]},
            { label:'By Subject', items:[
              { label:'Mathematics (5)', icon:'📐' },
              { label:'Science (4)', icon:'🔬' },
              { label:'English (3)', icon:'📚' },
              { label:'Social Studies (2)', icon:'🗺️' },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <div key={item.label}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] cursor-pointer transition-all ${(item as any).active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {(item as any).badge && <span className="bg-crimson text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{(item as any).badge}</span>}
                </div>
              ))}
            </div>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="font-display text-[26px] font-bold text-gray-800">My Library</h1>
              <div className="text-[14px] text-gray-500 mt-1">14 quizzes · Personal collection</div>
            </div>
            <Link href="/create" className="btn-primary">+ Create New</Link>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {MY_QUIZZES.map(q => (
              <div key={q.title} className="card overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer group">
                <div className="h-28 flex items-center justify-center text-5xl relative" style={{ background: q.bg }}>
                  {q.emoji}
                  <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[11px] font-bold px-2 py-0.5 rounded-md">{q.qs} Qs</div>
                </div>
                <div className="p-4">
                  <div className="font-bold text-[15px] mb-1">{q.title}</div>
                  <div className="text-[12px] text-gray-400 mb-3">{q.meta}</div>
                  <div className="flex gap-2">
                    <Link href="/create" className="flex-1 py-1.5 rounded-lg border-2 border-gray-200 text-[12px] font-semibold text-center hover:border-royal hover:text-royal transition-all">✏️ Edit</Link>
                    <button onClick={() => toast('📤 Assignment created!')} className="flex-1 py-1.5 rounded-lg border-2 border-gray-200 text-[12px] font-semibold hover:border-royal hover:text-royal transition-all">📤 Assign</button>
                    <Link href="/play" className="flex-1 py-1.5 rounded-lg bg-royal text-white text-[12px] font-semibold text-center hover:bg-royal-light transition-all">▶ Host</Link>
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
