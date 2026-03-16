'use client'

import { useEffect, useState } from 'react'
import { useUserStore } from '@/stores/user-store'
import { BookOpen, Mic, MessageCircle, Trophy, Flame, Star, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const navItems = [
  { icon: BookOpen, label: 'Уроки', href: '/lessons', color: 'text-blue-500' },
  { icon: Mic, label: 'Голос', href: '/voice', color: 'text-green-500' },
  { icon: MessageCircle, label: 'Чат', href: '/chat', color: 'text-purple-500' },
  { icon: Trophy, label: 'Достижения', href: '/achievements', color: 'text-yellow-500' },
]

export default function DashboardPage() {
  const { profile, updateXP } = useUserStore()
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 6) setGreeting('Доброй ночи')
    else if (hour < 12) setGreeting('Доброе утро')
    else if (hour < 18) setGreeting('Добрый день')
    else setGreeting('Добрый вечер')
  }, [])

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Загрузка...</h1>
          <p className="text-muted-foreground">Пожалуйста, подождите</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted pb-20">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{greeting},</p>
              <h1 className="text-2xl font-bold">{profile.name}</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-orange-500/10 px-3 py-1.5 rounded-full">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-orange-500">{profile.streak}</span>
              </div>
              <div className="flex items-center gap-2 bg-yellow-500/10 px-3 py-1.5 rounded-full">
                <Star className="w-5 h-5 text-yellow-500" />
                <span className="font-bold text-yellow-500">{profile.xp} XP</span>
              </div>
              <Link href="/profile/settings">
                <Settings className="w-6 h-6 text-muted-foreground hover:text-foreground transition" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Level Progress */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Твой уровень</p>
              <p className="text-3xl font-bold text-primary">{profile.level}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">До следующего уровня</p>
              <p className="text-lg font-semibold">{1000 - (profile.xp % 1000)} XP</p>
            </div>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(profile.xp % 1000) / 10}%` }}
            />
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4">Быстрый старт</h2>
        <div className="grid grid-cols-2 gap-4">
          {navItems.slice(0, 4).map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition text-center"
            >
              <item.icon className={`w-10 h-10 ${item.color} mx-auto mb-3`} />
              <p className="font-semibold">{item.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily Quest */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">📚 Ежедневная цель</h3>
              <p className="text-muted-foreground">Выполни 5 упражнений сегодня</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">2/5</p>
              <p className="text-sm text-muted-foreground">упражнений</p>
            </div>
          </div>
          <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '40%' }} />
          </div>
        </div>
      </section>

      {/* Continue Learning */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4">Продолжить обучение</h2>
        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Present Simple</h3>
              <p className="text-sm text-muted-foreground">Грамматика • A1</p>
              <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '60%' }} />
              </div>
            </div>
            <Link href="/lessons/1">
              <Button size="sm">Продолжить</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-pb">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-around">
            {[
              { icon: BookOpen, label: 'Уроки', href: '/dashboard' },
              { icon: Mic, label: 'Голос', href: '/voice' },
              { icon: MessageCircle, label: 'Чат', href: '/chat' },
              { icon: Settings, label: 'Профиль', href: '/profile' },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center py-2 px-4 text-muted-foreground hover:text-foreground transition"
              >
                <item.icon className="w-6 h-6 mb-1" />
                <span className="text-xs">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </main>
  )
}
