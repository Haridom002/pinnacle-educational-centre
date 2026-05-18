-- ═══════════════════════════════════════════════════════════
-- PINNACLE EDUCATIONAL CENTRE — SUPABASE DATABASE SCHEMA
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────────
-- SCHOOLS
-- ─────────────────────────────────────────────────
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL DEFAULT 'Pinnacle Educational Centre',
  location TEXT DEFAULT 'Amrahia, off Adenta–Dodowa Road, Ghana',
  motto TEXT DEFAULT 'Veritas et Virtus',
  established_year INT DEFAULT 2009,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ROLES ENUM
-- ─────────────────────────────────────────────────
CREATE TYPE user_role AS ENUM ('super_admin','school_admin','teacher','student','parent');

-- ─────────────────────────────────────────────────
-- PROFILES (extends Supabase auth.users)
-- ─────────────────────────────────────────────────
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  school_id UUID REFERENCES schools(id),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  student_id TEXT UNIQUE,          -- e.g. PEC-3A-001
  avatar_url TEXT,
  phone TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- CLASSES
-- ─────────────────────────────────────────────────
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id),
  name TEXT NOT NULL,              -- e.g. "JHS 3A"
  grade_level TEXT NOT NULL,       -- e.g. "JHS 3"
  academic_year TEXT DEFAULT '2024/25',
  teacher_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- CLASS ENROLLMENTS
-- ─────────────────────────────────────────────────
CREATE TABLE class_enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  class_id UUID REFERENCES classes(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, student_id)
);

-- ─────────────────────────────────────────────────
-- SUBJECTS
-- ─────────────────────────────────────────────────
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id),
  name TEXT NOT NULL,              -- e.g. "Mathematics"
  code TEXT,                       -- e.g. "MATH"
  icon TEXT DEFAULT '📚',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- QUIZZES
-- ─────────────────────────────────────────────────
CREATE TYPE quiz_visibility AS ENUM ('private','school','public');

CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id),
  created_by UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  subject_id UUID REFERENCES subjects(id),
  grade_level TEXT,
  cover_emoji TEXT DEFAULT '📝',
  cover_color TEXT DEFAULT '#1a3a8f',
  visibility quiz_visibility DEFAULT 'school',
  is_published BOOLEAN DEFAULT FALSE,
  play_count INT DEFAULT 0,
  total_questions INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- QUIZ QUESTIONS
-- ─────────────────────────────────────────────────
CREATE TYPE question_type AS ENUM (
  'multiple_choice','true_false','fill_blank','poll',
  'open_ended','puzzle','image_choice','slide'
);

CREATE TABLE quiz_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
  order_index INT NOT NULL DEFAULT 0,
  question_text TEXT NOT NULL,
  question_type question_type DEFAULT 'multiple_choice',
  image_url TEXT,
  time_limit_seconds INT DEFAULT 20,
  points INT DEFAULT 1000,
  difficulty TEXT DEFAULT 'medium',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ANSWER OPTIONS
-- ─────────────────────────────────────────────────
CREATE TABLE answer_options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID REFERENCES quiz_questions(id) ON DELETE CASCADE,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN DEFAULT FALSE,
  color TEXT,
  icon TEXT,
  order_index INT DEFAULT 0
);

-- ─────────────────────────────────────────────────
-- GAME SESSIONS (Live Games)
-- ─────────────────────────────────────────────────
CREATE TYPE session_status AS ENUM ('lobby','active','completed','cancelled');

CREATE TABLE game_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES quizzes(id),
  hosted_by UUID REFERENCES profiles(id),
  class_id UUID REFERENCES classes(id),
  game_pin TEXT UNIQUE NOT NULL,
  status session_status DEFAULT 'lobby',
  current_question_index INT DEFAULT 0,
  is_team_mode BOOLEAN DEFAULT FALSE,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- GAME PARTICIPANTS
-- ─────────────────────────────────────────────────
CREATE TABLE game_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES game_sessions(id) ON DELETE CASCADE,
  player_id UUID REFERENCES profiles(id),
  nickname TEXT NOT NULL,
  total_score INT DEFAULT 0,
  correct_answers INT DEFAULT 0,
  wrong_answers INT DEFAULT 0,
  avg_response_time_ms INT DEFAULT 0,
  rank INT,
  joined_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- GAME ANSWERS
-- ─────────────────────────────────────────────────
CREATE TABLE game_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES game_sessions(id) ON DELETE CASCADE,
  participant_id UUID REFERENCES game_participants(id) ON DELETE CASCADE,
  question_id UUID REFERENCES quiz_questions(id),
  answer_option_id UUID REFERENCES answer_options(id),
  answer_text TEXT,
  is_correct BOOLEAN DEFAULT FALSE,
  points_earned INT DEFAULT 0,
  response_time_ms INT,
  answered_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ASSIGNMENTS (Homework)
-- ─────────────────────────────────────────────────
CREATE TYPE assignment_status AS ENUM ('draft','active','closed');

CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quiz_id UUID REFERENCES quizzes(id),
  assigned_by UUID REFERENCES profiles(id),
  class_id UUID REFERENCES classes(id),
  title TEXT NOT NULL,
  instructions TEXT,
  due_date TIMESTAMPTZ,
  status assignment_status DEFAULT 'active',
  notify_parents BOOLEAN DEFAULT TRUE,
  allow_retakes BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ASSIGNMENT SUBMISSIONS
-- ─────────────────────────────────────────────────
CREATE TABLE assignment_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
  student_id UUID REFERENCES profiles(id),
  score INT,
  max_score INT,
  percentage DECIMAL(5,2),
  time_taken_seconds INT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(assignment_id, student_id)
);

-- ─────────────────────────────────────────────────
-- ATTENDANCE
-- ─────────────────────────────────────────────────
CREATE TYPE attendance_status AS ENUM ('present','absent','late','excused');

CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  class_id UUID REFERENCES classes(id),
  student_id UUID REFERENCES profiles(id),
  recorded_by UUID REFERENCES profiles(id),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  status attendance_status DEFAULT 'present',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(class_id, student_id, date)
);

-- ─────────────────────────────────────────────────
-- LESSON PLANS
-- ─────────────────────────────────────────────────
CREATE TABLE lesson_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id),
  teacher_id UUID REFERENCES profiles(id),
  class_id UUID REFERENCES classes(id),
  subject_id UUID REFERENCES subjects(id),
  title TEXT NOT NULL,
  objectives TEXT[],
  content TEXT,
  resources JSONB DEFAULT '[]',
  lesson_date DATE NOT NULL,
  duration_minutes INT DEFAULT 45,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ACHIEVEMENTS / BADGES
-- ─────────────────────────────────────────────────
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT DEFAULT '🏆',
  criteria JSONB,
  xp_reward INT DEFAULT 100
);

CREATE TABLE student_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES profiles(id),
  achievement_id UUID REFERENCES achievements(id),
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, achievement_id)
);

-- ─────────────────────────────────────────────────
-- LEADERBOARDS (cached)
-- ─────────────────────────────────────────────────
CREATE TABLE leaderboards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id),
  class_id UUID REFERENCES classes(id),
  student_id UUID REFERENCES profiles(id),
  total_xp INT DEFAULT 0,
  quizzes_completed INT DEFAULT 0,
  avg_score DECIMAL(5,2) DEFAULT 0,
  rank INT,
  period TEXT DEFAULT 'all_time',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_plans ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Quizzes: teachers can CRUD their own, all can read school quizzes
CREATE POLICY "Teachers can manage own quizzes"
  ON quizzes FOR ALL USING (created_by = auth.uid());

CREATE POLICY "School members can view school quizzes"
  ON quizzes FOR SELECT USING (
    visibility IN ('school','public')
  );

-- Attendance: teachers can manage their class attendance
CREATE POLICY "Teachers manage attendance"
  ON attendance FOR ALL USING (recorded_by = auth.uid());

-- Game sessions: anyone can read active sessions (for joining by PIN)
CREATE POLICY "Anyone can read active game sessions"
  ON game_sessions FOR SELECT USING (status IN ('lobby','active'));

CREATE POLICY "Teachers can manage own game sessions"
  ON game_sessions FOR ALL USING (hosted_by = auth.uid());

-- ─────────────────────────────────────────────────
-- FUNCTIONS
-- ─────────────────────────────────────────────────

-- Generate unique 6-digit game PIN
CREATE OR REPLACE FUNCTION generate_game_pin()
RETURNS TEXT AS $$
DECLARE
  pin TEXT;
  exists_count INT;
BEGIN
  LOOP
    pin := LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0');
    SELECT COUNT(*) INTO exists_count FROM game_sessions
    WHERE game_pin = pin AND status IN ('lobby','active');
    EXIT WHEN exists_count = 0;
  END LOOP;
  RETURN pin;
END;
$$ LANGUAGE plpgsql;

-- Auto-generate student ID
CREATE OR REPLACE FUNCTION generate_student_id(p_class_name TEXT)
RETURNS TEXT AS $$
DECLARE
  next_num INT;
  class_code TEXT;
BEGIN
  class_code := REPLACE(REPLACE(p_class_name, ' ', '-'), '/', '-');
  SELECT COUNT(*) + 1 INTO next_num FROM profiles
  WHERE student_id LIKE 'PEC-' || class_code || '-%';
  RETURN 'PEC-' || class_code || '-' || LPAD(next_num::TEXT, 3, '0');
END;
$$ LANGUAGE plpgsql;

-- ─────────────────────────────────────────────────
-- SEED: Default school + subjects
-- ─────────────────────────────────────────────────
INSERT INTO schools (name, location, motto, established_year)
VALUES ('Pinnacle Educational Centre', 'Amrahia, off Adenta–Dodowa Road, Ghana', 'Veritas et Virtus', 2009);

INSERT INTO subjects (name, code, icon) VALUES
  ('Mathematics', 'MATH', '📐'),
  ('Science', 'SCI', '🔬'),
  ('English Language', 'ENG', '📚'),
  ('Social Studies', 'SOC', '🗺️'),
  ('Religious & Moral Education', 'RME', '🙏'),
  ('Information & Communication Technology', 'ICT', '💻'),
  ('French', 'FRE', '🇫🇷'),
  ('Ghanaian Language (Twi)', 'TWI', '🇬🇭'),
  ('Creative Arts', 'ART', '🎨'),
  ('Physical Education', 'PE', '⚽');

INSERT INTO achievements (name, description, icon, xp_reward) VALUES
  ('First Quiz', 'Complete your first quiz', '🎯', 100),
  ('Top Scorer', 'Rank #1 in class', '🥇', 500),
  ('On Fire', 'Score 100% five times', '🔥', 300),
  ('Speed Star', 'Answer 10 questions in under 3 seconds each', '⚡', 200),
  ('Scholar', 'Complete 14 quizzes in a term', '📚', 400),
  ('Perfect Attendance', 'Full attendance for a month', '📋', 350),
  ('Pinnacle Star', 'Maintain 95%+ average for a full term', '🌟', 1000);
