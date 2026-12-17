-- ============================================================
-- EduAdapt AI - Seed Data
-- Demo data for development and presentation
-- ============================================================

INSERT INTO users (id, email, password_hash, role, name) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'alex.johnson@eduadapt.ai', '$2b$12$LJ3m4ys3LzJXEBKDHiKaXOekeykfkQq4Fp1q4Fp1q4Fp1q4Fp1q', 'student', 'Alex Johnson'),
  ('a0000000-0000-0000-0000-000000000002', 'sarah.mitchell@eduadapt.ai', '$2b$12$LJ3m4ys3LzJXEBKDHiKaXOekeykfkQq4Fp1q4Fp1q4Fp1q', 'teacher', 'Sarah Mitchell'),
  ('a0000000-0000-0000-0000-000000000003', 'pat.johnson@eduadapt.ai', '$2b$12$LJ3m4ys3LzJXEBKDHiKaXOekeykfkQq4Fp1q4Fp1q4Fp1q', 'parent', 'Pat Johnson'),
  ('a0000000-0000-0000-0000-000000000004', 'admin@eduadapt.ai', '$2b$12$LJ3m4ys3LzJXEBKDHiKaXOekeykfkQq4Fp1q4Fp1q4Fp1q', 'admin', 'Admin User')
ON CONFLICT (email) DO NOTHING;

INSERT INTO students (id, user_id, name, grade) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Alex Johnson', 'Grade 7')
ON CONFLICT DO NOTHING;

INSERT INTO student_profiles (student_id, preferences, strengths, support_areas, pace, focus_pattern, session_duration, ai_summary) VALUES
  ('b0000000-0000-0000-0000-000000000001',
   '["visual", "interactive"]'::jsonb,
   '["Visual reasoning", "Problem solving", "Pattern recognition"]'::jsonb,
   '["Reading comprehension", "Sustained attention", "Spelling"]'::jsonb,
   'moderate', 'short-bursts', 20,
   'Alex learns best with visual and step-by-step explanations. Short focused sessions of 15-20 minutes with frequent breaks yield the best results.')
ON CONFLICT DO NOTHING;

INSERT INTO subjects (id, name, description) VALUES
  ('c0000000-0000-0000-0000-000000000001', 'Mathematics', 'Numbers, algebra, geometry'),
  ('c0000000-0000-0000-0000-000000000002', 'Science', 'Biology, physics, chemistry'),
  ('c0000000-0000-0000-0000-000000000003', 'English', 'Reading, writing, grammar'),
  ('c0000000-0000-0000-0000-000000000004', 'History', 'World and local history')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (subject_id, title, content, difficulty, learning_style) VALUES
  ('c0000000-0000-0000-0000-000000000001', 'Fractions — Visual Lesson', 'Learn fractions using visual models.', 'Beginner', 'Visual'),
  ('c0000000-0000-0000-0000-000000000002', 'Photosynthesis — Simple Explanation', 'Understand how plants make food.', 'Beginner', 'Simple Text'),
  ('c0000000-0000-0000-0000-000000000001', 'Algebra — Step-by-Step Practice', 'Learn to solve equations one step at a time.', 'Intermediate', 'Step-by-Step'),
  ('c0000000-0000-0000-0000-000000000003', 'Reading — 10-minute Focus Session', 'Short reading exercise to build attention.', 'Beginner', 'Audio')
ON CONFLICT DO NOTHING;

INSERT INTO recommendations (student_id, title, reason, difficulty, learning_style, estimated_time, subject) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'Fractions — Visual Lesson', 'Recommended because you learn better with visual explanations.', 'Beginner', 'Visual', 15, 'Mathematics'),
  ('b0000000-0000-0000-0000-000000000001', 'Photosynthesis — Simple Explanation', 'Recommended because you prefer simplified content.', 'Beginner', 'Simple Text', 12, 'Science'),
  ('b0000000-0000-0000-0000-000000000001', 'Algebra — Step-by-Step Practice', 'Recommended based on your recent progress.', 'Intermediate', 'Step-by-Step', 20, 'Mathematics'),
  ('b0000000-0000-0000-0000-000000000001', 'Reading — 10-minute Focus Session', 'Recommended to build sustained attention.', 'Beginner', 'Audio', 10, 'English')
ON CONFLICT DO NOTHING;

INSERT INTO notifications (user_id, title, message, read, type) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'Personalized lesson ready', 'Your visual fractions lesson is ready to start.', false, 'lesson'),
  ('a0000000-0000-0000-0000-000000000001', 'Quiz improvement', 'You improved your quiz score by 12% this week!', false, 'achievement'),
  ('a0000000-0000-0000-0000-000000000001', 'Focus session', 'Try today''s 10-minute focus session.', false, 'reminder'),
  ('a0000000-0000-0000-0000-000000000001', 'New activity', 'Your teacher added a new science activity.', true, 'teacher')
ON CONFLICT DO NOTHING;
