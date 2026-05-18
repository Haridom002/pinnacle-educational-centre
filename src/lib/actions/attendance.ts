'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import type { AttendanceStatus } from '@/types/database'

export async function getClassStudents(classId: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('class_enrollments')
    .select('student:profiles(id,full_name,student_id,avatar_url)')
    .eq('class_id', classId)
  return data?.map(d => d.student) || []
}

export async function getTodayAttendance(classId: string) {
  const supabase = createClient()
  const today = new Date().toISOString().split('T')[0]
  const { data } = await supabase
    .from('attendance')
    .select('*')
    .eq('class_id', classId)
    .eq('date', today)
  return data || []
}

export async function saveAttendance(
  classId: string,
  records: { student_id: string; status: AttendanceStatus; notes?: string }[]
) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const today = new Date().toISOString().split('T')[0]

  // Upsert all records
  const upsertData = records.map(r => ({
    class_id: classId,
    student_id: r.student_id,
    recorded_by: user.id,
    date: today,
    status: r.status,
    notes: r.notes || null,
  }))

  const { error } = await supabase
    .from('attendance')
    .upsert(upsertData, { onConflict: 'class_id,student_id,date' })

  if (error) return { error: error.message }
  revalidatePath('/attendance')
  return { success: true }
}

export async function getMonthlyAttendance(classId: string, studentId: string, month: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('attendance')
    .select('*')
    .eq('class_id', classId)
    .eq('student_id', studentId)
    .like('date', `${month}%`)
  return data || []
}

export async function getAttendanceStats(classId: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('attendance')
    .select('status, date')
    .eq('class_id', classId)
    .order('date', { ascending: false })
  return data || []
}
