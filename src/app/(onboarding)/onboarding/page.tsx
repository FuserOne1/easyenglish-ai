'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'

type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

const levels: { value: Level; label: string; description: string }[] = [
  { value: 'A1', label: 'Beginner (A1)', description: 'Начинаю с нуля' },
  { value: 'A2', label: 'Elementary (A2)', description: 'Знаю базовые фразы' },
  { value: 'B1', label: 'Intermediate (B1)', description: 'Могу объясниться' },
  { value: 'B2', label: 'Upper-Intermediate (B2)', description: 'Уверенно говорю' },
  { value: 'C1', label: 'Advanced (C1)', description: 'Свободно владею' },
  { value: 'C2', label: 'Proficiency (C2)', description: 'Почти носитель' },
]

const goals = [
  '🎓 Учеба за границей',
  '💼 Работа в международной компании',
  '✈️ Путешествия',
  '🎬 Фильмы и сериалы в оригинале',
  '📚 Саморазвитие',
  '🎮 Игры и комьюнити',
  '💬 Общение с друзьями',
  '🧠 Для мозга',
]

const interests = [
  '💻 Технологии',
  '🎮 Игры',
  '🎬 Кино и сериалы',
  '📺 YouTube',
  '🎵 Музыка',
  '📚 Книги',
  '⚽ Спорт',
  '🍳 Кулинария',
  '🧘 Психология',
  '💰 Бизнес',
  '🎨 Искусство',
  '🌍 Путешествия',
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null)
  const [selectedGoals, setSelectedGoals] = useState<string[]>([])
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [name, setName] = useState('')

  const handleToggle = (
    item: string,
    selected: string[],
    setSelected: (items: string[]) => void,
    max?: number
  ) => {
    if (selected.includes(item)) {
      setSelected(selected.filter(i => i !== item))
    } else {
      if (max && selected.length >= max) return
      setSelected([...selected, item])
    }
  }

  const canProceed = () => {
    if (step === 1 && name.trim() && selectedLevel) return true
    if (step === 2 && selectedGoals.length > 0) return true
    if (step === 3 && selectedInterests.length > 0) return true
    return false
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Здесь будет сохранение в БД
      console.log({ name, level: selectedLevel, goals: selectedGoals, interests: selectedInterests })
      router.push('/dashboard')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Шаг {step} из 3</span>
            <span>{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Name & Level */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">Давай познакомимся!</h1>
              <p className="text-muted-foreground">
                Я составлю персональную программу обучения
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Как к тебе обращаться?
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Твоё имя"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Твой текущий уровень английского
                </label>
                <div className="space-y-2">
                  {levels.map(level => (
                    <button
                      key={level.value}
                      onClick={() => setSelectedLevel(level.value)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition ${
                        selectedLevel === level.value
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="font-semibold">{level.label}</div>
                      <div className="text-sm text-muted-foreground">
                        {level.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Goals */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Какие у тебя цели?</h1>
              <p className="text-muted-foreground">
                Выбери хотя бы одну причину изучения
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {goals.map(goal => (
                <button
                  key={goal}
                  onClick={() => handleToggle(goal, selectedGoals, setSelectedGoals)}
                  className={`p-4 rounded-lg border-2 transition ${
                    selectedGoals.includes(goal)
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Interests */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Что тебе интересно?</h1>
              <p className="text-muted-foreground">
                Я буду подбирать контент под твои увлечения
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {interests.map(interest => (
                <button
                  key={interest}
                  onClick={() => handleToggle(interest, selectedInterests, setSelectedInterests)}
                  className={`p-4 rounded-lg border-2 transition ${
                    selectedInterests.includes(interest)
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex gap-4">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="flex-1"
            >
              Назад
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1"
          >
            {step === 3 ? 'Начать обучение' : 'Далее'}
            {step < 3 && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </main>
  )
}
