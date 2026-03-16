# Easy English AI 🇬🇧

PWA-приложение для глубокого изучения английского языка с использованием AI.

## 🚀 Особенности

- **AI-помощник** на базе Google Gemini 2.5 Flash
- **Голосовая практика** с OpenAI GPT-4o Audio
- **Персонализация** под уровень, цели и интересы
- **Геймификация** — очки, уровни, достижения, стрики
- **6 цветовых тем** на выбор
- **PWA** — работает как нативное приложение на телефоне

## 📦 Стек

- **Frontend:** Next.js 14 + TypeScript
- **PWA:** next-pwa
- **UI:** Tailwind CSS + shadcn/ui
- **БД:** Supabase (PostgreSQL + Auth)
- **AI:** OpenRouter (Gemini + GPT-4o Audio)
- **Хостинг:** Vercel

## 🛠️ Установка

1. **Клонируйте репозиторий**
```bash
git clone https://github.com/FuserOne1/easyenglish-ai.git
cd easyenglish-ai
```

2. **Установите зависимости**
```bash
npm install
```

3. **Настройте переменные окружения**
```bash
cp .env.example .env.local
```

Заполните `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` — URL вашего проекта Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Anon key из Supabase
- `OPENROUTER_API_KEY` — API ключ из OpenRouter
- `NEXT_PUBLIC_SITE_URL` — URL сайта (для prod)

4. **Запустите разработку**
```bash
npm run dev
```

Откройте http://localhost:3000

## 📱 Структура

```
src/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Авторизация
│   ├── (onboarding)/     # Онбординг
│   ├── (main)/           # Основной интерфейс
│   │   ├── dashboard/    # Главная
│   │   ├── flashcards/   # Карточки
│   │   ├── exercises/    # Упражнения
│   │   ├── chat/         # Чат-бот
│   │   ├── lessons/      # Уроки
│   │   └── profile/      # Профиль
│   └── api/              # API роуты
├── components/
│   ├── ui/               # UI компоненты
│   └── theme-provider.tsx
├── lib/
│   ├── supabase/         # Supabase клиент
│   └── openrouter/       # AI логика
├── stores/               # Zustand store
└── types/                # TypeScript типы
```

## 🎨 Цветовые темы

1. **Ocean** — синий (по умолчанию)
2. **Forest** — зелёный
3. **Sunset** — оранжевый
4. **Midnight** — тёмный
5. **Minimal** — ч/б
6. **Lavender** — фиолетовый

## 📈 План разработки

- [x] Настройка проекта
- [ ] Авторизация + Профиль
- [ ] Онбординг с AI
- [ ] Карточки слов
- [ ] Чат-бот
- [ ] Упражнения + Голос
- [ ] Геймификация
- [ ] Уроки
- [ ] OCR (распознавание с фото)
- [ ] Тестирование + Деплой

## 🌐 Деплой

1. Залейте проект на Vercel
2. Добавьте переменные окружения в Vercel
3. Готово!

## 📝 Лицензия

MIT
