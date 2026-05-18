import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'

const students = [
  { rank:1, name:'Abena Kusi', id:'PEC-3A-001', avg:94, quizzes:'14/14', badge:'Excellent', badgeClass:'badge-green', medal:'🥇' },
  { rank:2, name:'Kofi Mensah', id:'PEC-3A-002', avg:88, quizzes:'13/14', badge:'Excellent', badgeClass:'badge-green', medal:'🥈' },
  { rank:3, name:'Ama Serwaa', id:'PEC-3A-003', avg:81, quizzes:'14/14', badge:'Good', badgeClass:'badge-blue', medal:'🥉' },
  { rank:4, name:'Yaw Boateng', id:'PEC-3A-004', avg:76, quizzes:'12/14', badge:'Good', badgeClass:'badge-blue', medal:'4' },
  { rank:5, name:'Akosua Darko', id:'PEC-3A-005', avg:68, quizzes:'11/14', badge:'Average', badgeClass:'badge-gold', medal:'5' },
  { rank:6, name:'Emmanuel Tawiah', id:'PEC-3A-006', avg:43, quizzes:'9/14', badge:'Needs Help', badgeClass:'badge-red', medal:'6' },
]

const BAR_HEIGHTS = [60, 90, 140, 110, 80, 50]
const BAR_COLORS = ['#1a3a8f','#c0181e','#f4b942','#18a860','#7c3aed','#0891b2']

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Reports', items:[
              { href:'/reports', icon:'📊', label:'Overview', active:true },
              { href:'/reports', icon:'🧑‍🎓', label:'By Student' },
              { href:'/reports', icon:'📝', label:'By Quiz' },
              { href:'/reports', icon:'👥', label:'By Class' },
              { href:'/reports', icon:'📅', label:'By Date' },
            ]},
            { label:'Export', items:[
              { href:'/reports', icon:'📄', label:'Export PDF' },
              { href:'/reports', icon:'📊', label:'Export Excel' },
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
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="mb-7">
            <h1 className="font-display text-[26px] font-bold text-gray-800">Reports & Analytics</h1>
            <div className="text-[14px] text-gray-500 mt-1">JHS 3A · Mathematics · Term 2, 2024/25</div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-4 gap-4 mb-7">
            {[
              { label:'Class Average', value:'76%', change:'↑ +4% vs last month', color:'text-green-600', positive:true },
              { label:'Quizzes Done', value:'14', change:'This term', color:'text-royal', positive:true },
              { label:'Top Scorer', value:'94%', change:'Abena K.', color:'text-yellow-500', positive:true },
              { label:'Needs Support', value:'5', change:'Below 50%', color:'text-red-500', positive:false },
            ].map(s => (
              <div key={s.label} className="card p-5 hover:shadow-md transition-all cursor-pointer">
                <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{s.label}</div>
                <div className={`font-display text-[32px] font-bold my-2 ${s.color}`}>{s.value}</div>
                <div className={`text-[12px] font-semibold ${s.positive ? 'text-green-600' : 'text-red-500'}`}>{s.change}</div>
              </div>
            ))}
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-2 gap-5 mb-7">
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-bold text-[15px]">Score Distribution</div>
              <div className="p-5 flex items-end justify-center gap-3 h-48 bg-gradient-to-b from-royal-pale to-white">
                {BAR_HEIGHTS.map((h, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="rounded-t-md w-8 transition-all hover:brightness-110 cursor-pointer"
                      style={{ height: h, background: BAR_COLORS[i] }}/>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 flex justify-center gap-5 text-[11px] text-gray-400 font-semibold">
                {['50-59','60-69','70-79','80-89','90-99','100'].map(l => <span key={l}>{l}</span>)}
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 font-bold text-[15px]">Weekly Performance Trend</div>
              <div className="p-5 flex items-center justify-center h-48">
                <svg viewBox="0 0 300 120" className="w-full">
                  <polyline points="20,90 70,70 120,60 170,45 220,50 270,30"
                    stroke="#1a3a8f" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="20,100 70,90 120,85 170,80 220,78 270,65"
                    stroke="#c0181e" strokeWidth="2" fill="none" strokeDasharray="5,3" strokeLinecap="round" strokeLinejoin="round"/>
                  {[20,70,120,170,220,270].map((x,i) => (
                    <circle key={i} cx={x} cy={[90,70,60,45,50,30][i]} r="4" fill="#1a3a8f"/>
                  ))}
                </svg>
              </div>
              <div className="px-5 py-3 flex gap-5 text-[12px]">
                <span className="flex items-center gap-1.5 text-royal font-semibold">── Class Avg</span>
                <span className="flex items-center gap-1.5 text-crimson font-semibold">-- School Avg</span>
              </div>
            </div>
          </div>

          {/* STUDENT TABLE */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="font-bold text-[15px]">Student Performance Table</div>
              <button className="text-[13px] text-royal font-semibold hover:text-crimson transition-colors">Export →</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-100">
                    {['Rank','Student','ID','Avg Score','Progress','Quizzes','Status'].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-gray-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                      <td className="px-4 py-3 text-xl">{s.medal}</td>
                      <td className="px-4 py-3 font-semibold text-[14px]">{s.name}</td>
                      <td className="px-4 py-3 font-mono text-[12px] text-gray-400">{s.id}</td>
                      <td className="px-4 py-3">
                        <span className={`font-bold text-[14px] ${s.avg >= 80 ? 'text-green-600' : s.avg >= 60 ? 'text-royal' : 'text-red-500'}`}>
                          {s.avg}%
                        </span>
                      </td>
                      <td className="px-4 py-3 w-40">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all"
                              style={{ width:`${s.avg}%`, background: s.avg >= 80 ? '#18a860' : s.avg >= 60 ? '#1a3a8f' : '#c0181e' }}/>
                          </div>
                          <span className="text-[12px] font-semibold text-gray-500 w-7">{s.avg}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[13px] text-gray-500">{s.quizzes}</td>
                      <td className="px-4 py-3"><span className={s.badgeClass}>{s.badge}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
