'use client'

import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'

const TEACHERS = [
  { name:'Mr. Kwame Owusu', subject:'Mathematics', class:'JHS 3A', quizzes:14, attendance:'94%', status:'Active', statusClass:'badge-green' },
  { name:'Mrs. Abena Asante', subject:'Science', class:'JHS 2B', quizzes:10, attendance:'91%', status:'Active', statusClass:'badge-green' },
  { name:'Mr. Kofi Mensah', subject:'Social Studies', class:'JHS 1A', quizzes:8, attendance:'87%', status:'Active', statusClass:'badge-green' },
  { name:'Mrs. Ama Boateng', subject:'English', class:'JHS 2A', quizzes:12, attendance:'96%', status:'Active', statusClass:'badge-green' },
  { name:'Mr. Eric Amponsah', subject:'R.M.E', class:'JHS 3B', quizzes:6, attendance:'82%', status:'On Leave', statusClass:'badge-blue' },
]

const BAR_HEIGHTS = [80,100,70,120,90,110]
const BAR_COLORS = ['#1a3a8f','#18a860','#c0181e','#f4b942','#7c3aed','#0891b2']

export default function AdminPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Administration', items:[
              { href:'/admin', icon:'🏫', label:'School Overview', active:true },
              { href:'/admin', icon:'👥', label:'Teachers' },
              { href:'/admin', icon:'🧑‍🎓', label:'Students' },
              { href:'/admin', icon:'👨‍👩‍👧', label:'Parents' },
              { href:'/admin', icon:'🏛️', label:'Classes' },
            ]},
            { label:'Management', items:[
              { href:'/reports', icon:'📊', label:'School Analytics' },
              { href:'/admin', icon:'⚙️', label:'Settings' },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <Link key={item.label} href={item.href}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] transition-all ${(item as any).active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>{item.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="px-5 pt-4 flex flex-col gap-2">
            <button onClick={() => toast('👨‍🏫 Add teacher form')} className="btn-primary text-[13px] py-2 w-full">+ Add Teacher</button>
            <button onClick={() => toast('🧑‍🎓 Add student form')} className="btn-outline text-[13px] py-2 w-full">+ Add Student</button>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* SCHOOL HEADER */}
          <div className="flex items-center justify-between mb-7">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-royal flex items-center justify-center font-display font-black text-pinnacle-gold text-2xl border-2 border-royal-light">P</div>
              <div>
                <h1 className="font-display text-[26px] font-bold text-gray-800">Pinnacle Educational Centre</h1>
                <div className="text-[14px] text-gray-500">Amrahia, off Adenta–Dodowa Road, Ghana · EST 2009</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">Motto</div>
              <div className="text-[16px] font-bold text-royal mt-0.5">Veritas et Virtus</div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-4 gap-4 mb-7">
            {[
              { icon:'🧑‍🎓', value:'1,240', label:'Total Students', color:'text-royal' },
              { icon:'👨‍🏫', value:'48', label:'Teachers', color:'text-green-600' },
              { icon:'🏛️', value:'24', label:'Classes', color:'text-yellow-500' },
              { icon:'📊', value:'320', label:'Quizzes Made', color:'text-purple-600' },
            ].map(s => (
              <div key={s.label} className="card p-5 text-center hover:shadow-md transition-all cursor-pointer">
                <div className="text-[32px] mb-2">{s.icon}</div>
                <div className={`font-display text-[28px] font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* TEACHER TABLE */}
          <div className="card overflow-hidden mb-7">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="font-bold text-[15px]">Teacher Overview</div>
              <button onClick={() => toast('👨‍🏫 Add teacher')} className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">+ Add Teacher</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-100">
                    {['Teacher','Subject','Class','Quizzes','Attendance','Status','Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-gray-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TEACHERS.map(t => (
                    <tr key={t.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-[14px]">{t.name}</td>
                      <td className="px-4 py-3 text-[13px] text-gray-600">{t.subject}</td>
                      <td className="px-4 py-3 text-[13px] text-gray-600">{t.class}</td>
                      <td className="px-4 py-3 text-[13px] font-semibold">{t.quizzes}</td>
                      <td className="px-4 py-3">
                        <span className={`font-bold text-[13px] ${parseInt(t.attendance) >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>{t.attendance}</span>
                      </td>
                      <td className="px-4 py-3"><span className={t.statusClass}>{t.status}</span></td>
                      <td className="px-4 py-3">
                        <Link href="/reports" className="text-[12px] border border-gray-200 rounded-lg px-2.5 py-1 font-semibold hover:border-royal hover:text-royal transition-colors">View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* BOTTOM CARDS */}
          <div className="grid grid-cols-2 gap-5">
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-bold text-[15px]">School-Wide Performance</div>
              <div className="p-5 flex items-end justify-center gap-3 h-44 bg-gradient-to-b from-royal-pale to-white">
                {BAR_HEIGHTS.map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="rounded-t-md w-8 hover:brightness-110 transition-all cursor-pointer"
                      style={{ height: h, background: BAR_COLORS[i] }}/>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 flex justify-center gap-4 text-[11px] text-gray-400 font-semibold">
                {['Maths','Science','English','Social','RME','ICT'].map(l => <span key={l}>{l}</span>)}
              </div>
            </div>

            <div className="card p-5">
              <div className="font-bold text-[15px] mb-4">Quick Actions</div>
              <div className="flex flex-col gap-2.5">
                {[
                  { label:'➕ Add New Teacher', action: () => toast('👨‍🏫 Add teacher form'), primary: true },
                  { label:'➕ Add New Student', action: () => toast('🧑‍🎓 Add student form') },
                  { label:'📊 School Report', href:'/reports' },
                  { label:'📢 Notify All Parents', action: () => toast.success('📤 Notification sent to all parents!') },
                  { label:'📋 View Attendance', href:'/attendance' },
                ].map(a => (
                  a.href
                    ? <Link key={a.label} href={a.href} className="btn-outline w-full py-2.5 text-[13px] text-center">{a.label}</Link>
                    : <button key={a.label} onClick={a.action} className={`${a.primary ? 'btn-primary' : 'btn-outline'} w-full py-2.5 text-[13px]`}>{a.label}</button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
