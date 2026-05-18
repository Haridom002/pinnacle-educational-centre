import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'

const BADGES = [
  { emoji:'🥇', name:'Top Scorer', desc:'Class #1 rank', earned: true },
  { emoji:'🔥', name:'On Fire', desc:'5 perfect scores', earned: true },
  { emoji:'⚡', name:'Speed Star', desc:'Fastest answers', earned: true },
  { emoji:'📚', name:'Scholar', desc:'14 quizzes done', earned: true },
  { emoji:'🌟', name:'Pinnacle Star', desc:'Locked · 95% avg', earned: false },
]

const LEADERBOARD = [
  { rank:'🥇', name:'Abena Kusi (You!)', xp:4820, avg:'94%', gold: true },
  { rank:'🥈', name:'Kofi Mensah', xp:4640, avg:'88%' },
  { rank:'🥉', name:'Ama Serwaa', xp:4500, avg:'81%' },
  { rank:'4', name:'Yaw Boateng', xp:4200, avg:'76%' },
  { rank:'5', name:'Akosua Darko', xp:3980, avg:'68%' },
]

export default function StudentPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">Student Portal</div>
          {[
            { href:'/student', icon:'🏠', label:'My Dashboard', active:true },
            { href:'/play', icon:'🎮', label:'Join Game' },
            { href:'/assign', icon:'📤', label:'My Assignments' },
            { href:'/student', icon:'🏆', label:'Leaderboard' },
            { href:'/student', icon:'🎖️', label:'My Badges' },
            { href:'/reports', icon:'📊', label:'My Progress' },
          ].map(item => (
            <Link key={item.label} href={item.href}
              className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] transition-all ${item.active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
              <span className="text-[18px] w-5 text-center">{item.icon}</span>{item.label}
            </Link>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* STUDENT HERO */}
          <div className="bg-gradient-to-br from-royal-dark to-royal rounded-3xl p-8 flex items-center gap-6 mb-7 text-white">
            <div className="w-[72px] h-[72px] rounded-full bg-white/15 border-[3px] border-pinnacle-gold flex items-center justify-center text-2xl font-bold shrink-0">AK</div>
            <div className="flex-1">
              <h1 className="font-display text-[22px] font-bold mb-1">Abena Kusi</h1>
              <p className="text-white/65 text-[13px]">JHS 3A · PEC-3A-001 · Pinnacle Educational Centre</p>
              <p className="text-[12px] text-white/40 mt-1">🏆 Top of Class · Excellent Student</p>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-white/50 uppercase tracking-wide">Total XP</div>
              <div className="font-display text-[40px] font-bold text-pinnacle-gold leading-none">4,820</div>
              <div className="w-40 h-2 bg-white/20 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-pinnacle-gold rounded-full" style={{ width:'72%' }}/>
              </div>
              <div className="text-[11px] text-white/40 mt-1">Level 8 · 1,180 XP to Level 9</div>
            </div>
          </div>

          {/* BADGES */}
          <div className="font-bold text-[15px] mb-3">🎖️ My Badges</div>
          <div className="flex gap-3 flex-wrap mb-7">
            {BADGES.map(b => (
              <div key={b.name} className={`card px-5 py-4 flex items-center gap-3 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all ${!b.earned ? 'opacity-50 border-dashed' : ''}`}>
                <span className="text-3xl">{b.emoji}</span>
                <div>
                  <div className="font-bold text-[13px]">{b.name}</div>
                  <div className="text-[11px] text-gray-400 mt-0.5">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-5 mb-7">
            {/* ASSIGNMENTS */}
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="font-bold text-[15px]">Pending Assignments</div>
                <Link href="/assign" className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">View All →</Link>
              </div>
              <div className="p-5">
                {[
                  { emoji:'📐', bg:'bg-blue-50', title:'Algebra Homework Set 3', meta:'Due: Tomorrow · Maths' },
                  { emoji:'📚', bg:'bg-teal-50', title:'English Essay Prep', meta:'Due: May 22 · English' },
                ].map(a => (
                  <div key={a.title} className="flex items-center gap-3.5 py-3 border-b border-gray-50 last:border-0">
                    <div className={`w-11 h-11 rounded-xl ${a.bg} flex items-center justify-center text-[22px] shrink-0`}>{a.emoji}</div>
                    <div className="flex-1">
                      <div className="text-[14px] font-semibold">{a.title}</div>
                      <div className="text-[12px] text-gray-400 mt-0.5">{a.meta}</div>
                    </div>
                    <Link href="/play" className="bg-crimson text-white text-[12px] font-bold px-3 py-1.5 rounded-lg hover:bg-crimson-light transition-all">Start →</Link>
                  </div>
                ))}
              </div>
            </div>

            {/* LEADERBOARD */}
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-bold text-[15px]">🏆 Class Leaderboard</div>
              <div className="p-5">
                {LEADERBOARD.map(p => (
                  <div key={p.name} className={`flex items-center gap-3.5 py-3 border-b border-gray-50 last:border-0 rounded-xl ${p.gold ? '-mx-3 px-3 bg-yellow-50' : ''}`}>
                    <span className="text-[20px] w-8 text-center">{p.rank}</span>
                    <div className="flex-1">
                      <div className={`text-[14px] font-semibold ${p.gold ? 'text-yellow-700' : ''}`}>{p.name}</div>
                      <div className="text-[12px] text-gray-400 mt-0.5">{p.xp.toLocaleString()} XP · {p.avg} avg</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* JOIN GAME CTA */}
          <div className="bg-gradient-to-r from-crimson-dark to-crimson rounded-3xl p-8 flex items-center justify-between gap-6">
            <div>
              <div className="font-display text-[24px] font-bold text-white mb-2">Ready to Play? 🎮</div>
              <div className="text-[15px] text-white/70">Ask your teacher for the Game PIN and join the live game!</div>
            </div>
            <Link href="/play" className="btn-gold px-8 py-4 text-[15px] shrink-0">Join Now →</Link>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
