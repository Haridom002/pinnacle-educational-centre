export type UserRole = 'super_admin' | 'school_admin' | 'teacher' | 'student' | 'parent'
export type QuizVisibility = 'private' | 'school' | 'public'
export type SessionStatus = 'lobby' | 'active' | 'completed' | 'cancelled'
export type AssignmentStatus = 'draft' | 'active' | 'closed'
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused'
export type QuestionType = 'multiple_choice' | 'true_false' | 'fill_blank' | 'poll' | 'open_ended' | 'puzzle' | 'image_choice' | 'slide'

export interface School {
  id: string
  name: string
  location: string
  motto: string
  established_year: number
  logo_url?: string
  created_at: string
}

export interface Profile {
  id: string
  school_id: string
  full_name: string
  email: string
  role: UserRole
  student_id?: string
  avatar_url?: string
  phone?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Class {
  id: string
  school_id: string
  name: string
  grade_level: string
  academic_year: string
  teacher_id: string
  teacher?: Profile
  created_at: string
}

export interface Subject {
  id: string
  name: string
  code: string
  icon: string
}

export interface Quiz {
  id: string
  school_id: string
  created_by: string
  title: string
  description?: string
  subject_id?: string
  grade_level?: string
  cover_emoji: string
  cover_color: string
  visibility: QuizVisibility
  is_published: boolean
  play_count: number
  total_questions: number
  created_at: string
  updated_at: string
  subject?: Subject
  creator?: Profile
  questions?: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  quiz_id: string
  order_index: number
  question_text: string
  question_type: QuestionType
  image_url?: string
  time_limit_seconds: number
  points: number
  difficulty: string
  options?: AnswerOption[]
}

export interface AnswerOption {
  id: string
  question_id: string
  option_text: string
  is_correct: boolean
  color?: string
  icon?: string
  order_index: number
}

export interface GameSession {
  id: string
  quiz_id: string
  hosted_by: string
  class_id?: string
  game_pin: string
  status: SessionStatus
  current_question_index: number
  is_team_mode: boolean
  started_at?: string
  ended_at?: string
  created_at: string
  quiz?: Quiz
  participants?: GameParticipant[]
}

export interface GameParticipant {
  id: string
  session_id: string
  player_id?: string
  nickname: string
  total_score: number
  correct_answers: number
  wrong_answers: number
  rank?: number
}

export interface Assignment {
  id: string
  quiz_id: string
  assigned_by: string
  class_id: string
  title: string
  instructions?: string
  due_date?: string
  status: AssignmentStatus
  notify_parents: boolean
  allow_retakes: boolean
  created_at: string
  quiz?: Quiz
  class?: Class
  submissions?: AssignmentSubmission[]
}

export interface AssignmentSubmission {
  id: string
  assignment_id: string
  student_id: string
  score?: number
  max_score?: number
  percentage?: number
  time_taken_seconds?: number
  submitted_at: string
  student?: Profile
}

export interface AttendanceRecord {
  id: string
  class_id: string
  student_id: string
  recorded_by: string
  date: string
  status: AttendanceStatus
  notes?: string
  student?: Profile
}

export interface LessonPlan {
  id: string
  school_id: string
  teacher_id: string
  class_id: string
  subject_id: string
  title: string
  objectives: string[]
  content?: string
  resources: Resource[]
  lesson_date: string
  duration_minutes: number
  is_completed: boolean
  completed_at?: string
  subject?: Subject
  class?: Class
}

export interface Resource {
  name: string
  type: 'pdf' | 'slides' | 'video' | 'quiz' | 'link'
  url?: string
  size?: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  xp_reward: number
}

export interface LeaderboardEntry {
  student_id: string
  total_xp: number
  quizzes_completed: number
  avg_score: number
  rank: number
  student?: Profile
}
