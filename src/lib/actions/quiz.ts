'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Quiz, QuizQuestion, AnswerOption } from '@/types/database'

export async function createQuiz(data: Partial<Quiz>) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: quiz, error } = await supabase
    .from('quizzes')
    .insert({ ...data, created_by: user.id })
    .select().single()

  if (error) return { error: error.message }
  revalidatePath('/library')
  return { quiz }
}

export async function updateQuiz(id: string, data: Partial<Quiz>) {
  const supabase = createClient()
  const { error } = await supabase
    .from('quizzes').update({ ...data, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) return { error: error.message }
  revalidatePath('/library')
  revalidatePath(`/create/${id}`)
  return { success: true }
}

export async function deleteQuiz(id: string) {
  const supabase = createClient()
  const { error } = await supabase.from('quizzes').delete().eq('id', id)
  if (error) return { error: error.message }
  revalidatePath('/library')
  redirect('/library')
}

export async function duplicateQuiz(id: string) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  // Fetch original quiz with questions and options
  const { data: original } = await supabase
    .from('quizzes')
    .select('*, questions:quiz_questions(*, options:answer_options(*))')
    .eq('id', id).single()

  if (!original) return { error: 'Quiz not found' }

  // Create copy
  const { data: newQuiz, error } = await supabase
    .from('quizzes')
    .insert({
      title: `${original.title} (Copy)`,
      description: original.description,
      subject_id: original.subject_id,
      grade_level: original.grade_level,
      cover_emoji: original.cover_emoji,
      cover_color: original.cover_color,
      visibility: 'private',
      created_by: user.id,
      school_id: original.school_id,
    }).select().single()

  if (error || !newQuiz) return { error: error?.message || 'Failed to duplicate' }

  // Copy questions and options
  for (const q of original.questions || []) {
    const { data: newQ } = await supabase.from('quiz_questions').insert({
      quiz_id: newQuiz.id,
      question_text: q.question_text,
      question_type: q.question_type,
      order_index: q.order_index,
      time_limit_seconds: q.time_limit_seconds,
      points: q.points,
      difficulty: q.difficulty,
    }).select().single()

    if (newQ) {
      for (const opt of q.options || []) {
        await supabase.from('answer_options').insert({
          question_id: newQ.id,
          option_text: opt.option_text,
          is_correct: opt.is_correct,
          color: opt.color,
          icon: opt.icon,
          order_index: opt.order_index,
        })
      }
    }
  }

  revalidatePath('/library')
  return { quiz: newQuiz }
}

export async function addQuestion(quizId: string, data: Partial<QuizQuestion>) {
  const supabase = createClient()
  const { data: question, error } = await supabase
    .from('quiz_questions').insert({ ...data, quiz_id: quizId }).select().single()
  if (error) return { error: error.message }
  return { question }
}

export async function updateQuestion(id: string, data: Partial<QuizQuestion>) {
  const supabase = createClient()
  const { error } = await supabase.from('quiz_questions').update(data).eq('id', id)
  if (error) return { error: error.message }
  return { success: true }
}

export async function saveAnswerOptions(questionId: string, options: Partial<AnswerOption>[]) {
  const supabase = createClient()
  // Delete existing options
  await supabase.from('answer_options').delete().eq('question_id', questionId)
  // Insert new ones
  const { error } = await supabase.from('answer_options')
    .insert(options.map(o => ({ ...o, question_id: questionId })))
  if (error) return { error: error.message }
  return { success: true }
}

export async function getMyQuizzes() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []
  const { data } = await supabase
    .from('quizzes')
    .select('*, subject:subjects(name,icon)')
    .eq('created_by', user.id)
    .order('updated_at', { ascending: false })
  return data || []
}

export async function getSchoolQuizzes() {
  const supabase = createClient()
  const { data } = await supabase
    .from('quizzes')
    .select('*, subject:subjects(name,icon), creator:profiles(full_name)')
    .eq('visibility', 'school')
    .eq('is_published', true)
    .order('play_count', { ascending: false })
  return data || []
}

export async function getQuizWithQuestions(id: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('quizzes')
    .select('*, questions:quiz_questions(*, options:answer_options(*))')
    .eq('id', id).single()
  return data
}
