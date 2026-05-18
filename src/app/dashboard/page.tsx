import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'

const stats = [
  { label: 'Total Students', value: '38', change: '↑ +2 this term', color: 'text-royal', positive: true },
  { label: 'Avg. Quiz Score', value: '76%', change: '↑ +4% vs last week', color: 'text-green-600', positive: true },
  { label: 'Today\'s Attendance', value: '35/38', change: '↓ 3 absent', color: 'text-yellow-500', positive: false },
  { label: 'Quizzes Created', value: '14', change: '↑ +3 this month', color: 'text-purple-600', positive: true },
]

const recentQuizzes = [
  { emoji: '📐', title: 'Pythagoras Theorem', meta: '10 questions · Maths · JHS 3', bg: 'bg-blue-50' },
  { emoji: '🔬', title: 'Cell Biology Basics', meta: '15 questions · Science · JHS 2', bg: 'bg-green-50' },
  { emoji: '🗺️', title: 'Ghana History Quiz', meta: '12 questions · Social Studies · JHS 1', bg: 'bg-red-50' },
  { emoji: '🔤', title: 'English Grammar: Tenses', meta: '8 questions · English · JHS 2', bg: 'bg-purple-50' },
]

const schedule = [
  { time: '7:30 – 8:15 AM', subject: 'Mathematics', class: 'JHS 3A', topic: 'Algebra', status: 'now', statusLabel: 'Active Now', statusColor: 'badge-blue' },
  { time: '9:00 – 9:45 AM', subject: 'Science', class: 'JHS 2B', topic: 'Ecosystems', status: 'upcoming', statusLabel: 'Upcoming', statusColor: 'badge-gold' },
  { time: '10:00 – 10:45 AM', subject: 'Mathematics', class: 'JHS 1A', topic: 'Fractions', status: 'upcoming', statusLabel: 'Upcoming', statusColor: 'badge-gold' },
  { time: '2:00 – 2:45 PM', subject: 'Science Quiz', class: 'JHS 3A', topic: 'Cell Biology', status: 'quiz', statusLabel: 'Quiz Day', statusColor: 'badge-red' },
]

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        {/* SIDEBAR */}
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label: 'Main', items: [
              { href:'/dashboard', icon:'🏠', label:'Dashboard', active: true },
              { href:'/create', icon:'✏️', label:'Create Quiz' },
              { href:'/library', icon:'📚', label:'My Library', badge:'14' },
              { href:'/discover', icon:'🔍', label:'Discover' },
            ]},
            { label: 'Teaching', items: [
              { href:'/play', icon:'🎮', label:'Host Live Game' },
              { href:'/assign', icon:'📤', label:'Assignments', badge:'3' },
              { href:'/lessons', icon:'📖', label:'Lesson Plans' },
              { href:'/attendance', icon:'📋', label:'Attendance' },
            ]},
            { label: 'Analysis', items: [
              { href:'/reports', icon:'📊', label:'Reports' },
            ]},
            { label: 'School', items: [
              { href:'/admin', icon:'⚙️', label:'Admin Panel' },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <Link key={item.href} href={item.href}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] transition-all ${item.active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && <span className="bg-crimson text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>}
                </Link>
              ))}
            </div>
          ))}
        </aside>

        {/* MAIN */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <div className="text-[13px] text-gray-400 font-medium">Good morning 👋</div>
              <h1 className="font-display text-[26px] font-bold text-gray-800 my-1">Mr. Kwame Owusu</h1>
              <div className="text-[14px] text-gray-500">Mathematics & Science · JHS 3A</div>
            </div>
            <div className="flex gap-2.5">
              <Link href="/attendance" className="btn-outline text-[13px] py-2 px-4">📋 Take Register</Link>
              <Link href="/create" className="btn-primary text-[13px] py-2 px-4">+ Create Quiz</Link>
              <Link href="/play" className="btn-danger text-[13px] py-2 px-4">🎮 Host Game</Link>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-4 gap-4 mb-7">
            {stats.map(s => (
              <div key={s.label} className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{s.label}</div>
                <div className={`font-display text-[32px] font-bold my-2 ${s.color}`}>{s.value}</div>
                <div className={`text-[12px] font-semibold ${s.positive ? 'text-green-600' : 'text-red-500'}`}>{s.change}</div>
              </div>
            ))}
          </div>

          {/* QUIZ + ASSIGNMENTS */}
          <div className="grid grid-cols-2 gap-5 mb-7">
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="font-bold text-[15px]">Recent Quizzes</div>
                <Link href="/library" className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">View All →</Link>
              </div>
              <div className="p-5 flex flex-col gap-0">
                {recentQuizzes.map(q => (
                  <div key={q.title} className="flex items-center gap-3.5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 -mx-5 px-5 rounded-xl cursor-pointer group transition-colors">
                    <div className={`w-11 h-11 rounded-xl ${q.bg} flex items-center justify-center text-[22px] shrink-0`}>{q.emoji}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[14px] font-semibold truncate">{q.title}</div>
                      <div className="text-[12px] text-gray-400 mt-0.5">{q.meta}</div>
                    </div>
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href="/create" className="text-[12px] border border-gray-200 rounded-lg px-2.5 py-1 font-semibold hover:border-royal hover:text-royal transition-colors">Edit</Link>
                      <Link href="/play" className="text-[12px] bg-crimson text-white rounded-lg px-2.5 py-1 font-semibold hover:bg-crimson-light transition-colors">▶ Play</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="font-bold text-[15px]">Active Assignments</div>
                <Link href="/assign" className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">Manage →</Link>
              </div>
              <div className="p-5 flex flex-col gap-0">
                {[
                  { emoji:'📐', bg:'bg-yellow-50', title:'Algebra Homework Set 3', meta:'Due: Tomorrow · 22/38 submitted', badge:'Active', badgeClass:'badge-green' },
                  { emoji:'🔬', bg:'bg-red-50', title:'Ecosystem Review Quiz', meta:'Overdue · 31/38 submitted', badge:'Due!', badgeClass:'badge-red' },
                  { emoji:'📚', bg:'bg-teal-50', title:'English Essay Prep', meta:'Due in 3 days · 10/38 submitted', badge:'New', badgeClass:'badge-blue' },
                ].map(a => (
                  <Link key={a.title} href="/assign"
                    className="flex items-center gap-3.5 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 -mx-5 px-5 rounded-xl cursor-pointer transition-colors">
                    <div className={`w-11 h-11 rounded-xl ${a.bg} flex items-center justify-center text-[22px] shrink-0`}>{a.emoji}</div>
                    <div className="flex-1">
                      <div className="text-[14px] font-semibold">{a.title}</div>
                      <div className="text-[12px] text-gray-400 mt-0.5">{a.meta}</div>
                    </div>
                    <span className={a.badgeClass}>{a.badge}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* TODAY'S SCHEDULE */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="font-bold text-[15px]">Today's Schedule</div>
              <Link href="/lessons" className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">View Plans →</Link>
            </div>
            <div className="p-5 grid grid-cols-4 gap-3">
              {schedule.map(s => (
                <Link key={s.time} href="/lessons"
                  className="border-2 border-gray-100 rounded-xl p-4 hover:border-royal hover:shadow-sm transition-all cursor-pointer">
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wide mb-1.5">{s.time}</div>
                  <div className="text-[15px] font-bold mb-1">{s.subject}</div>
                  <div className="text-[12px] text-gray-500">{s.class} · {s.topic}</div>
                  <div className="mt-2.5"><span className={s.statusColor}>{s.statusLabel}</span></div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
