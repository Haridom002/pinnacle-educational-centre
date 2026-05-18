'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'

const LESSONS = [
  { id:1, subject:'Mathematics', icon:'📐', color:'#1a3a8f', title:'Introduction to Algebra', class:'JHS 3A', date:'May 19, 2025', duration:45,
    objectives:['Define a variable and write algebraic expressions','Solve one-step linear equations','Apply algebra to real-life word problems'],
    resources:[{name:'Algebra Notes',type:'pdf',size:'2.4 MB'},{name:'Lesson Slides',type:'slides',size:'5.1 MB'},{name:'Algebra Quiz',type:'quiz',size:'10 Qs'}] },
  { id:2, subject:'Science', icon:'🔬', color:'#18a860', title:'Ecosystems & Food Chains', class:'JHS 2B', date:'May 19, 2025', duration:45,
    objectives:['Define ecosystem and its components','Explain the concept of a food chain','Identify producers, consumers, and decomposers'],
    resources:[{name:'Ecosystem Notes',type:'pdf',size:'1.8 MB'},{name:'Food Chain Diagram',type:'slides',size:'3.2 MB'},{name:'Ecosystem Quiz',type:'quiz',size:'12 Qs'}] },
  { id:3, subject:'Mathematics', icon:'📐', color:'#1a3a8f', title:'Fractions & Decimals', class:'JHS 1A', date:'May 20, 2025', duration:45,
    objectives:['Convert fractions to decimals','Compare fractions using common denominators','Solve fraction word problems'],
    resources:[{name:'Fractions Notes',type:'pdf',size:'1.5 MB'},{name:'Practice Worksheet',type:'slides',size:'0.8 MB'}] },
  { id:4, subject:'English', icon:'📚', color:'#7c3aed', title:'Verb Tenses Review', class:'JHS 2B', date:'May 21, 2025', duration:45,
    objectives:['Identify and use past, present, and future tenses','Construct sentences with correct tense agreement','Correct tense errors in passages'],
    resources:[{name:'Grammar Notes',type:'pdf',size:'1.2 MB'},{name:'Tenses Quiz',type:'quiz',size:'8 Qs'}] },
  { id:5, subject:'Science', icon:'🔬', color:'#18a860', title:'Cell Structure & Function', class:'JHS 3A', date:'May 22, 2025', duration:45,
    objectives:['Identify parts of a cell under the microscope','Compare plant and animal cells','Describe the function of each cell organelle'],
    resources:[{name:'Cell Biology Notes',type:'pdf',size:'3.1 MB'},{name:'Cell Quiz',type:'quiz',size:'15 Qs'}] },
]

const resourceIcon = (type: string) => ({ pdf:'📄', slides:'📊', quiz:'🎮', video:'📹', link:'🔗' }[type] || '📎')

export default function LessonsPage() {
  const [active, setActive] = useState(0)
  const [completed, setCompleted] = useState<number[]>([])
  const lesson = LESSONS[active]

  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label:'Lesson Plans', items:[
              { label:'All Lessons', icon:'📖', active:true },
              { label:'This Week', icon:'📅' },
              { label:'Completed', icon:'✅' },
              { label:'Drafts', icon:'📝' },
            ]},
            { label:'By Subject', items:[
              { label:'Mathematics', icon:'📐' },
              { label:'Science', icon:'🔬' },
              { label:'English', icon:'📚' },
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
          <div className="px-5 pt-4">
            <button onClick={() => toast('📖 New lesson plan form opening...')} className="btn-primary w-full text-[13px] py-2">+ New Lesson Plan</button>
          </div>
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="font-display text-[26px] font-bold text-gray-800">Lesson Plans</h1>
              <div className="text-[14px] text-gray-500 mt-1">Plan, deliver, and track your teaching</div>
            </div>
            <button onClick={() => toast('📖 New lesson plan')} className="btn-primary">+ New Lesson Plan</button>
          </div>

          <div className="grid grid-cols-[280px_1fr] gap-5">
            {/* LESSON LIST */}
            <div className="card overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 font-bold text-[14px]">Lessons</div>
              {LESSONS.map((l, i) => (
                <div key={l.id} onClick={() => setActive(i)}
                  className={`px-4 py-3.5 border-b border-gray-50 last:border-0 cursor-pointer border-l-[3px] transition-all ${i === active ? 'bg-royal-pale border-l-royal' : 'border-l-transparent hover:bg-gray-50'}`}>
                  <div className="text-[10px] font-bold uppercase tracking-wide mb-1" style={{ color: l.color }}>{l.subject}</div>
                  <div className="text-[14px] font-semibold text-gray-800 mb-0.5 flex items-center gap-2">
                    {l.title}
                    {completed.includes(l.id) && <span className="badge-green">Done</span>}
                  </div>
                  <div className="text-[11px] text-gray-400">{l.date} · {l.class}</div>
                </div>
              ))}
            </div>

            {/* LESSON DETAIL */}
            <div className="card p-7">
              <div className="mb-6 pb-5 border-b border-gray-100">
                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold mb-3"
                  style={{ background: `${lesson.color}18`, color: lesson.color }}>
                  {lesson.icon} {lesson.subject}
                </div>
                <h2 className="font-display text-[24px] font-bold mb-3">{lesson.title}</h2>
                <div className="flex gap-6 flex-wrap">
                  {[['Class', lesson.class],['Date', lesson.date],['Duration', `${lesson.duration} min`],['Teacher','Mr. Owusu']].map(([k,v]) => (
                    <div key={k} className="text-[13px] text-gray-500"><span className="font-semibold text-gray-800">{v}</span> · {k}</div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="font-bold text-[14px] mb-3">Learning Objectives</div>
                {lesson.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-gray-50 last:border-0">
                    <span className="text-green-500 text-[16px] mt-0.5 shrink-0">✓</span>
                    <span className="text-[14px] text-gray-700">{obj}</span>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div className="font-bold text-[14px] mb-3">Resources & Materials</div>
                <div className="grid grid-cols-3 gap-3">
                  {lesson.resources.map(r => (
                    <div key={r.name} onClick={() => toast(`📂 Opening ${r.name}...`)}
                      className="border-2 border-gray-100 rounded-xl p-4 cursor-pointer hover:border-royal hover:shadow-sm transition-all flex items-center gap-3">
                      <span className="text-[22px]">{resourceIcon(r.type)}</span>
                      <div>
                        <div className="text-[13px] font-semibold">{r.name}</div>
                        <div className="text-[11px] text-gray-400">{r.size}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button onClick={() => { setCompleted(c => [...c, lesson.id]); toast.success('✅ Lesson marked complete!') }}
                  className="btn-primary py-2.5 px-5">✅ Mark Complete</button>
                <Link href="/create" className="btn-outline py-2.5 px-5">🎮 Launch Quiz</Link>
                <Link href="/attendance" className="btn-outline py-2.5 px-5">📋 Take Attendance</Link>
                <button onClick={() => toast('✏️ Editing lesson...')} className="btn-outline py-2.5 px-5">✏️ Edit</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
