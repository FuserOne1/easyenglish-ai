-- Seed achievements
INSERT INTO achievements (name, description, icon, criteria, xp_reward) VALUES
  ('Первые шаги', 'Заверши первое упражнение', '🎯', '{"type": "exercises_completed", "count": 1}', 50),
  ('Словарный запас', 'Выучи 10 слов', '📚', '{"type": "words_learned", "count": 10}', 100),
  ('Недельный стрик', '7 дней подряд в приложении', '🔥', '{"type": "streak_days", "count": 7}', 200),
  ('Грамматик', 'Заверши 5 уроков по грамматике', '✏️', '{"type": "grammar_lessons", "count": 5}', 150),
  ('Говорун', 'Проведи 10 диалогов с ботом', '💬', '{"type": "chat_dialogues", "count": 10}', 200),
  ('Месяц обучения', '30 дней стрик', '🏆', '{"type": "streak_days", "count": 30}', 500),
  ('Словарный магнат', 'Выучи 100 слов', '👑', '{"type": "words_learned", "count": 100}', 400),
  ('Перфекционист', 'Получи 100% за 10 упражнений', '💯', '{"type": "perfect_scores", "count": 10}', 300),
  ('Ранняя пташка', 'Занимайся в 6 утра', '🌅', '{"type": "early_bird", "count": 1}', 100),
  ('Ночная сова', 'Занимайся после полуночи', '🦉', '{"type": "night_owl", "count": 1}', 100);
