'use client'

import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import Link from 'next/link'
import toast from 'react-hot-toast'

type Status = 'P' | 'A' | 'L'

const STUDENTS = [
  { id: 'PEC-3A-001', name: 'Abena Kusi', initials: 'AK', color: '#1a3a8f' },
  { id: 'PEC-3A-002', name: 'Kofi Mensah', initials: 'KM', color: '#18a860' },
  { id: 'PEC-3A-003', name: 'Ama Serwaa', initials: 'AS', color: '#c0181e' },
  { id: 'PEC-3A-004', name: 'Yaw Boateng', initials: 'YB', color: '#7c3aed' },
  { id: 'PEC-3A-005', name: 'Akosua Darko', initials: 'AD', color: '#0891b2' },
  { id: 'PEC-3A-006', name: 'Emmanuel Tawiah', initials: 'ET', color: '#f4b942' },
  { id: 'PEC-3A-007', name: 'Adwoa Ansah', initials: 'AA', color: '#1a3a8f' },
  { id: 'PEC-3A-008', name: 'Kweku Frimpong', initials: 'KF', color: '#18a860' },
  { id: 'PEC-3A-009', name: 'Adjoa Asante', initials: 'AJ', color: '#c0181e' },
  { id: 'PEC-3A-010', name: 'Nana Osei', initials: 'NO', color: '#7c3aed' },
  { id: 'PEC-3A-011', name: 'Serwa Boadu', initials: 'SB', color: '#0891b2' },
  { id: 'PEC-3A-012', name: 'Prince Acheampong', initials: 'PA', color: '#1a3a8f' },
]

const CALENDAR = [
  { day: 1, status: 'P' }, { day: 2, status: 'P' }, { day: 3, status: 'P' },
  { day: 4, status: 'P' }, { day: 5, status: 'W' }, { day: 6, status: 'W' },
  { day: 7, status: 'P' }, { day: 8, status: 'P' }, { day: 9, status: 'P' },
  { day: 10, status: 'A' }, { day: 11, status: 'P' }, { day: 12, status: 'W' },
  { day: 13, status: 'W' }, { day: 14, status: 'P' }, { day: 15, status: 'P' },
  { day: 16, status: 'L' }, { day: 17, status: 'P' }, { day: 18, status: 'P' },
  { day: 19, status: 'T' }, { day: 20, status: 'W' },
]

export default function AttendancePage() {
  const [records, setRecords] = useState<Record<string, Status>>(
    Object.fromEntries(STUDENTS.map((s, i) => [s.id, i === 5 || i === 8 ? 'A' : i === 3 ? 'L' : 'P']))
  )
  const [saving, setSaving] = useState(false)

  const present = Object.values(records).filter(v => v === 'P').length
  const absent = Object.values(records).filter(v => v === 'A').length
  const late = Object.values(records).filter(v => v === 'L').length

  function setStatus(id: string, status: Status) {
    setRecords(r => ({ ...r, [id]: status }))
  }

  function markAll(status: Status) {
    setRecords(Object.fromEntries(STUDENTS.map(s => [s.id, status])))
    toast.success(`✅ All students marked ${status === 'P' ? 'Present' : status === 'A' ? 'Absent' : 'Late'}`)
  }

  async function saveRegister() {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    toast.success('✅ Register saved successfully!')
  }

  const calColor = (s: string) => {
    if (s === 'P') return 'bg-green-500 text-white'
    if (s === 'A') return 'bg-red-500 text-white'
    if (s === 'L') return 'bg-yellow-400 text-gray-800'
    if (s === 'W') return 'bg-gray-200 text-gray-400'
    return 'bg-royal text-white ring-2 ring-royal ring-offset-1'
  }

  return (
    <AppLayout>
      <div className="flex min-h-[calc(100vh-60px)]">
        {/* SIDEBAR */}
        <aside className="w-60 bg-white border-r-2 border-gray-100 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto shrink-0 py-5">
          {[
            { label: 'Attendance', items: [
              { href:'/attendance', icon:'📋', label:"Today's Register", active: true },
              { href:'/attendance', icon:'📅', label:'Monthly View' },
              { href:'/reports', icon:'📊', label:'Attendance Report' },
            ]},
            { label: 'Classes', items: [
              { href:'/attendance', icon:'👥', label:'JHS 3A' },
              { href:'/attendance', icon:'👥', label:'JHS 2B' },
              { href:'/attendance', icon:'👥', label:'JHS 1A' },
            ]},
            { label: 'Actions', items: [
              { href:'#', icon:'✅', label:'Submit Register', onClick: saveRegister },
              { href:'#', icon:'📄', label:'Export Report', onClick: () => toast.success('📄 Report exported!') },
            ]},
          ].map(section => (
            <div key={section.label}>
              <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-5 pt-3 pb-1.5">{section.label}</div>
              {section.items.map(item => (
                <Link key={item.label} href={item.href}
                  onClick={item.onClick}
                  className={`flex items-center gap-2.5 px-5 py-2.5 text-[14px] font-medium border-l-[3px] transition-all ${(item as any).active ? 'bg-royal-pale text-royal border-l-royal font-semibold' : 'text-gray-500 border-l-transparent hover:bg-gray-50 hover:text-gray-800'}`}>
                  <span className="text-[18px] w-5 text-center">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="font-display text-[26px] font-bold text-gray-800">Attendance Register</h1>
              <div className="text-[14px] text-gray-500 mt-1">JHS 3A · {new Date().toLocaleDateString('en-GH', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}</div>
            </div>
            <div className="flex gap-2.5">
              <button onClick={() => markAll('P')} className="btn-outline text-[13px] py-2">✓ Mark All Present</button>
              <button onClick={saveRegister} disabled={saving}
                className="btn-primary text-[13px] py-2 disabled:opacity-60">
                {saving ? '⏳ Saving...' : '💾 Save Register'}
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-4 gap-4 mb-7">
            {[
              { label:'Present', value: present, color:'text-green-600', bg:'bg-green-50' },
              { label:'Absent', value: absent, color:'text-red-600', bg:'bg-red-50' },
              { label:'Late', value: late, color:'text-yellow-600', bg:'bg-yellow-50' },
              { label:'Total', value: STUDENTS.length, color:'text-royal', bg:'bg-royal-pale' },
            ].map(s => (
              <div key={s.label} className={`${s.bg} rounded-2xl p-5 border-2 border-transparent`}>
                <div className="text-[11px] font-bold uppercase tracking-wide text-gray-400">{s.label}</div>
                <div className={`font-display text-[36px] font-bold mt-1 ${s.color}`}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* CALENDAR */}
          <div className="card mb-7 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 font-bold text-[15px]">May 2025 — Attendance Calendar</div>
            <div className="p-6">
              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                  <div key={d} className="text-center text-[11px] font-bold text-gray-400 pb-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                <div className="aspect-square rounded-lg bg-gray-100"></div>
                {CALENDAR.map(c => (
                  <div key={c.day}
                    className={`aspect-square rounded-lg flex items-center justify-center text-[13px] font-bold cursor-pointer hover:scale-105 transition-transform ${calColor(c.status)}`}>
                    {c.day}
                  </div>
                ))}
              </div>
              <div className="flex gap-5 mt-4 flex-wrap">
                {[['bg-green-500 text-white','Present'],['bg-red-500 text-white','Absent'],['bg-yellow-400 text-gray-800','Late'],['bg-gray-200 text-gray-400','Weekend/Holiday']].map(([cls, label]) => (
                  <div key={label} className="flex items-center gap-2 text-[12px] font-semibold text-gray-600">
                    <span className={`w-3.5 h-3.5 rounded ${cls.split(' ')[0]} inline-block`}/>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CLASS REGISTER */}
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="font-bold text-[15px]">Class Register — JHS 3A</div>
              <div className="text-[12px] text-gray-400">Click P / A / L to toggle status</div>
            </div>
            <div>
              {STUDENTS.map(s => {
                const status = records[s.id]
                return (
                  <div key={s.id} className="flex items-center gap-4 px-6 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[14px] font-bold text-white shrink-0"
                      style={{ background: s.color }}>{s.initials}</div>
                    <div className="flex-1 font-semibold text-[14px]">{s.name}</div>
                    <div className="font-mono text-[12px] text-gray-400">{s.id}</div>
                    <div className="flex rounded-lg overflow-hidden border-2 border-gray-200">
                      {(['P','A','L'] as Status[]).map(st => (
                        <button key={st} onClick={() => setStatus(s.id, st)}
                          className={`px-3 py-1.5 text-[12px] font-bold transition-all ${
                            status === st
                              ? st === 'P' ? 'bg-green-500 text-white'
                              : st === 'A' ? 'bg-red-500 text-white'
                              : 'bg-yellow-400 text-gray-800'
                              : 'bg-white text-gray-500 hover:bg-gray-100'
                          }`}>
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  )
}
