'use client'

import Link from 'next/link'
import { BookOpen, Mic, MessageCircle, Brain, Trophy, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold mb-6 text-foreground">
          Изучай английский с <span className="text-primary">AI-помощником</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Персонализированная программа, голосовая практика, чат-бот и умные упражнения.
          Глубокое понимание языка, а не просто заучивание.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/onboarding"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition flex items-center gap-2"
          >
            Начать обучение
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="#features"
            className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/10 transition"
          >
            Узнать больше
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Возможности приложения</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<BookOpen className="w-12 h-12 text-primary" />}
            title="Умные карточки"
            description="Интервальное повторение с AI-генерацией примеров и контекста"
          />
          <FeatureCard
            icon={<Mic className="w-12 h-12 text-primary" />}
            title="Голосовая практика"
            description="Разговор с AI-ботом, оценка произношения, аудио-упражнения"
          />
          <FeatureCard
            icon={<MessageCircle className="w-12 h-12 text-primary" />}
            title="Чат-бот"
            description="Диалоги на любые темы с разбором ошибок и объяснениями"
          />
          <FeatureCard
            icon={<Brain className="w-12 h-12 text-primary" />}
            title="Грамматика"
            description="Подробные объяснения правил с примерами из реальной жизни"
          />
          <FeatureCard
            icon={<Trophy className="w-12 h-12 text-primary" />}
            title="Геймификация"
            description="Очки, уровни, достижения и ежедневные стрики для мотивации"
          />
          <FeatureCard
            icon={<Brain className="w-12 h-12 text-primary" />}
            title="Персонализация"
            description="Программа подстраивается под твой уровень, цели и интересы"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-primary/10 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">Готов начать?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Пройди онбординг, и AI составит персональную программу обучения
          </p>
          <Link
            href="/onboarding"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition inline-flex items-center gap-2"
          >
            Начать бесплатно
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 Easy English AI. Изучай английский с умом.</p>
        </div>
      </footer>
    </main>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
