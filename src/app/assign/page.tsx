'use client'

import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'

const ASSIGNMENTS = [
  { emoji:'📐', bg:'bg-blue-50', title:'Algebra Homework Set 3', meta:'Maths · JHS 3A · Assigned: May 14 · Due: May 18',
    submitted:22, pending:16, avg:'74%', total:38, progress:58, status:'Active', statusClass:'badge-green' },
  { emoji:'🔬', bg:'bg-red-50', title:'Ecosystem Review Quiz', meta:'Science · JHS 2B · Assigned: May 10 · Due: May 15',
    submitted:31, pending:7, avg:'82%', total:38, progress:82, status:'Overdue', statusClass:'badge-red' },
  { emoji:'📚', bg:'bg-teal-50', title:'English Essay Prep Quiz', meta:'English · JHS 3A · Assigned: May 15 · Due: May 22',
    submitted:10, pending:28, avg:'68%', total:38, progress:26, status:'Active', statusClass:'badge-green' },
]

export default function AssignPage() {
  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Assignments', items:[
              { label:'All Assignments', icon:'📤', active:true },
              { label:'Active', icon:'✅' },
              { label:'Overdue', icon:'⏰' },
              { label:'Closed', icon:'🔒' },
            ]},
            { label:'By Class', items:[
              { label:'JHS 3A', icon:'👥' },
              { label:'JHS 2B', icon:'👥' },
              { label:'JHS 1A', icon:'👥' },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <div key={item.label}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] cursor-pointer transition-all ${(item as any).active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>{item.label}
                </div>
              ))}
            </div>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="font-display text-[26px] font-bold text-gray-800">Assignments</h1>
              <div className="text-[14px] text-gray-500 mt-1">Homework, challenges, and student-paced quizzes</div>
            </div>
            <button onClick={() => toast('📤 New assignment form')} className="btn-primary">+ New Assignment</button>
          </div>

          <div className="flex flex-col gap-4">
            {ASSIGNMENTS.map(a => (
              <div key={a.title} className="card overflow-hidden hover:shadow-md transition-all cursor-pointer">
                <div className="px-5 py-4 border-b border-gray-50 flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl ${a.bg} flex items-center justify-center text-[22px] shrink-0`}>{a.emoji}</div>
                  <div className="flex-1">
                    <div className="font-bold text-[15px] mb-0.5">{a.title}</div>
                    <div className="text-[12px] text-gray-400">{a.meta}</div>
                  </div>
                  <span className={a.statusClass}>{a.status}</span>
                </div>
                <div className="px-5 py-4 flex items-center gap-8">
                  {[
                    { value: a.submitted, label:'Submitted', color:'text-green-600' },
                    { value: a.pending, label:'Pending', color:'text-red-500' },
                    { value: a.avg, label:'Avg Score', color:'text-royal' },
                    { value: a.total, label:'Total Students', color:'text-yellow-500' },
                  ].map(s => (
                    <div key={s.label}>
                      <div className={`font-display text-[22px] font-bold ${s.color}`}>{s.value}</div>
                      <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                  <div className="ml-auto flex items-center gap-3">
                    <div className="text-[22px] font-bold text-royal">{a.progress}%</div>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-royal rounded-full" style={{ width:`${a.progress}%` }}/>
                    </div>
                    <div className="text-[11px] text-gray-400 font-semibold">Complete</div>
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
