'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function createGameSession(quizId: string, classId?: string) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  // Generate PIN via DB function
  const { data: pinData } = await supabase.rpc('generate_game_pin')
  const pin = pinData || Math.floor(100000 + Math.random() * 900000).toString()

  const { data: session, error } = await supabase
    .from('game_sessions')
    .insert({
      quiz_id: quizId,
      hosted_by: user.id,
      class_id: classId || null,
      game_pin: pin,
      status: 'lobby',
    }).select().single()

  if (error) return { error: error.message }
  return { session }
}

export async function startGameSession(sessionId: string) {
  const supabase = createClient()
  const { error } = await supabase
    .from('game_sessions')
    .update({ status: 'active', started_at: new Date().toISOString() })
    .eq('id', sessionId)
  if (error) return { error: error.message }
  return { success: true }
}

export async function endGameSession(sessionId: string) {
  const supabase = createClient()
  const { error } = await supabase
    .from('game_sessions')
    .update({ status: 'completed', ended_at: new Date().toISOString() })
    .eq('id', sessionId)
  if (error) return { error: error.message }
  revalidatePath('/reports')
  return { success: true }
}

export async function nextQuestion(sessionId: string, currentIndex: number) {
  const supabase = createClient()
  const { error } = await supabase
    .from('game_sessions')
    .update({ current_question_index: currentIndex + 1 })
    .eq('id', sessionId)
  if (error) return { error: error.message }
  return { success: true }
}

export async function joinGameByPin(pin: string, nickname: string) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: session } = await supabase
    .from('game_sessions')
    .select('*').eq('game_pin', pin).eq('status', 'lobby').single()

  if (!session) return { error: 'Game PIN not found or game already started' }

  const { data: participant, error } = await supabase
    .from('game_participants')
    .insert({
      session_id: session.id,
      player_id: user?.id || null,
      nickname,
      total_score: 0,
    }).select().single()

  if (error) return { error: error.message }
  return { session, participant }
}

export async function submitAnswer(
  sessionId: string,
  participantId: string,
  questionId: string,
  answerOptionId: string | null,
  answerText: string | null,
  responseTimeMs: number
) {
  const supabase = createClient()

  // Check if correct
  let isCorrect = false
  let pointsEarned = 0

  if (answerOptionId) {
    const { data: option } = await supabase
      .from('answer_options').select('is_correct').eq('id', answerOptionId).single()
    isCorrect = option?.is_correct || false

    if (isCorrect) {
      const { data: question } = await supabase
        .from('quiz_questions').select('points, time_limit_seconds').eq('id', questionId).single()
      if (question) {
        const speedBonus = Math.max(0, 1 - (responseTimeMs / (question.time_limit_seconds * 1000)))
        pointsEarned = Math.round(question.points * (0.5 + 0.5 * speedBonus))
      }
    }
  }

  // Save answer
  await supabase.from('game_answers').insert({
    session_id: sessionId,
    participant_id: participantId,
    question_id: questionId,
    answer_option_id: answerOptionId,
    answer_text: answerText,
    is_correct: isCorrect,
    points_earned: pointsEarned,
    response_time_ms: responseTimeMs,
  })

  // Update participant score
  if (pointsEarned > 0) {
    await supabase.rpc('increment_score', {
      p_participant_id: participantId,
      p_points: pointsEarned,
      p_correct: isCorrect
    })
  }

  return { isCorrect, pointsEarned }
}

export async function getSessionLeaderboard(sessionId: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from('game_participants')
    .select('*')
    .eq('session_id', sessionId)
    .order('total_score', { ascending: false })
    .limit(10)
  return data || []
}
