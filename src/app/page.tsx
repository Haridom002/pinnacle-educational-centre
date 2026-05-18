import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-royal-dark flex items-center px-6 h-[60px] shadow-lg">
        <div className="flex items-center gap-3 mr-8">
          <div className="w-9 h-9 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark text-lg border-2 border-white/20">P</div>
          <div>
            <div className="font-display font-bold text-white text-sm leading-none">Pinnacle</div>
            <div className="text-yellow-400 text-[9px] tracking-widest uppercase">Veritas et Virtus · EST 2009</div>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-1 overflow-x-auto">
          {[
            ['/', 'Home'],
            ['/dashboard', 'Dashboard'],
            ['/create', '✏️ Create'],
            ['/discover', 'Discover'],
            ['/play', '🎮 Play'],
            ['/admin', '⚙️ Admin'],
          ].map(([href, label]) => (
            <Link key={href} href={href}
              className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-white/75 hover:bg-white/10 hover:text-white transition-all whitespace-nowrap">
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-4 shrink-0">
          <Link href="/auth/login" className="px-3 py-1.5 rounded-lg border border-white/30 text-white text-[13px] font-semibold hover:bg-white/10 transition-all">Log In</Link>
          <Link href="/create" className="px-4 py-1.5 rounded-lg bg-pinnacle-gold text-royal-dark text-[13px] font-bold hover:brightness-110 transition-all">+ Create</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-[60px] bg-gradient-to-br from-royal-dark via-royal to-[#1e4ab5] min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[600px] h-[600px] rounded-full bg-white/[0.04] -top-48 -right-36"/>
          <div className="absolute w-[400px] h-[400px] rounded-full bg-crimson/[0.07] -bottom-24 -left-24"/>
          <div className="absolute w-48 h-48 rounded-full bg-pinnacle-gold/[0.06] top-1/3 right-1/5"/>
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16 px-12 py-16 max-w-7xl mx-auto">
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-pinnacle-gold/15 border border-pinnacle-gold/30 rounded-full px-4 py-1.5 text-pinnacle-gold text-xs font-bold tracking-wide mb-6">
              🏫 Pinnacle Educational Centre · Amrahia, Ghana
            </div>
            <h1 className="font-display font-black text-6xl lg:text-7xl text-white leading-[1.05] mb-5">
              <span className="text-pinnacle-gold">Learn.</span><br/>
              <span className="text-[#ff6b6e]">Play.</span><br/>
              Lead.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-md">
              Pinnacle's all-in-one digital platform for interactive quizzes, live classroom games, attendance tracking, lesson delivery, and school management.
            </p>
            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/create" className="px-7 py-4 bg-crimson text-white rounded-xl font-bold text-[15px] hover:bg-crimson-light hover:-translate-y-0.5 transition-all shadow-lg shadow-crimson/40">✏️ Create Quiz</Link>
              <Link href="/play" className="px-7 py-4 bg-pinnacle-gold text-royal-dark rounded-xl font-bold text-[15px] hover:brightness-110 hover:-translate-y-0.5 transition-all">🎮 Join Game</Link>
              <Link href="/admin" className="px-7 py-4 bg-white/10 text-white rounded-xl font-semibold text-[15px] border-2 border-white/25 hover:bg-white/20 transition-all">⚙️ Admin</Link>
            </div>
            <div className="flex gap-8">
              {[['1,240+','Students'],['48','Teachers'],['320+','Quizzes'],['2009','Founded']].map(([n,l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-bold text-pinnacle-gold">{n}</div>
                  <div className="text-white/50 text-xs mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 max-w-md flex flex-col gap-4">
            {[
              { icon:'✏️', bg:'bg-pinnacle-gold/20', title:'Create Quizzes', desc:'Build quizzes in minutes with AI, templates, and question banks.', href:'/create' },
              { icon:'🎮', bg:'bg-crimson/20', title:'Live Classroom Games', desc:'Host real-time games with leaderboards, PINs, and team modes.', href:'/play' },
              { icon:'📋', bg:'bg-green-500/20', title:'Attendance & Lessons', desc:'Daily registers, lesson plans, and productivity dashboards.', href:'/attendance' },
              { icon:'📊', bg:'bg-purple-500/20', title:'Analytics & Reports', desc:'Student performance, quiz results, and school-wide insights.', href:'/reports' },
            ].map(c => (
              <Link key={c.href} href={c.href}
                className="bg-white/10 backdrop-blur-md border border-white/18 rounded-2xl p-5 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 transition-all cursor-pointer group">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center text-xl shrink-0`}>{c.icon}</div>
                  <div className="flex-1">
                    <div className="text-white font-bold text-[15px] mb-1">{c.title}</div>
                    <div className="text-white/60 text-[13px] leading-relaxed">{c.desc}</div>
                  </div>
                  <div className="text-white/30 group-hover:text-white/70 transition-colors text-lg">→</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="relative z-10 bg-black/25 px-12 py-4 flex flex-wrap items-center gap-3">
          <span className="text-white/50 text-[13px]">Subjects:</span>
          {['Mathematics','English','Science','Social Studies','R.M.E','ICT','French','Twi','Creative Arts'].map(s => (
            <Link key={s} href="/discover"
              className="px-3 py-1 rounded-full bg-white/10 text-white/75 text-[12px] font-medium border border-white/15 hover:bg-white/20 hover:text-white transition-all">
              {s}
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-20 px-12">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-royal-pale text-royal rounded-full px-4 py-1.5 text-xs font-bold tracking-wide uppercase mb-4">🏆 Platform Features</div>
          <h2 className="font-display font-bold text-5xl text-gray-800 mb-3">Everything Pinnacle Needs,<br/>Built In One Place</h2>
          <p className="text-gray-500 text-lg max-w-xl mb-12 leading-relaxed">From quiz creation to school management — one platform for teachers, students, parents, and administrators.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon:'✏️', bg:'bg-blue-50', title:'Quiz Builder', desc:'Create quizzes from scratch, use AI generation, or pick from templates. Multiple choice, T/F, polls, and more.', href:'/create', link:'Create a Quiz →' },
              { icon:'🎮', bg:'bg-red-50', title:'Live Game Host', desc:'Generate a Game PIN, project on screen. Students join instantly. Real-time leaderboard with sound.', href:'/play', link:'Host a Game →' },
              { icon:'📚', bg:'bg-green-50', title:'Homework Assign', desc:'Assign quizzes as homework with deadlines, student-paced mode, and parent visibility.', href:'/assign', link:'Assign Now →' },
              { icon:'📋', bg:'bg-teal-50', title:'Attendance System', desc:'Daily class registers, P/A/L tracking, automated reports, and instant parent notifications.', href:'/attendance', link:'Take Register →' },
              { icon:'📖', bg:'bg-purple-50', title:'Lesson Delivery', desc:'Plan and deliver lessons digitally. Upload resources, set objectives, and log completion.', href:'/lessons', link:'Plan Lessons →' },
              { icon:'📊', bg:'bg-yellow-50', title:'Reports & Analytics', desc:'Student performance charts, quiz analytics, teacher dashboards, and school-wide reports.', href:'/reports', link:'View Reports →' },
            ].map(f => (
              <Link key={f.href} href={f.href}
                className="bg-white rounded-2xl border-2 border-gray-100 p-7 hover:shadow-lg hover:-translate-y-1 hover:border-transparent transition-all group">
                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center text-2xl mb-5`}>{f.icon}</div>
                <div className="font-bold text-[17px] mb-2">{f.title}</div>
                <div className="text-[14px] text-gray-500 leading-relaxed mb-4">{f.desc}</div>
                <div className="text-royal font-semibold text-[13px] group-hover:text-crimson transition-colors">{f.link}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-royal-dark to-royal py-20 text-center px-12">
        <div className="max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark text-3xl mx-auto mb-5">P</div>
          <h2 className="font-display font-bold text-4xl text-white mb-3">Veritas et Virtus</h2>
          <p className="text-white/70 text-[16px] leading-relaxed mb-8">Truth and Virtue — the foundation of Pinnacle Educational Centre since 2009.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/auth/login" className="px-7 py-4 bg-pinnacle-gold text-royal-dark rounded-xl font-bold text-[15px] hover:brightness-110 transition-all">Get Started Today</Link>
            <Link href="/admin" className="px-7 py-4 bg-white/10 text-white rounded-xl font-semibold text-[15px] border-2 border-white/25 hover:bg-white/20 transition-all">School Administration</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
