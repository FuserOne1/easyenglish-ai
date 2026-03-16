'use client'

import { useTheme } from '@/components/theme-provider'
import { useUserStore } from '@/stores/user-store'
import { Button } from '@/components/ui/button'
import { Palette, User, Bell, LogOut, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  const { theme, setTheme, availableThemes } = useTheme()
  const { profile, logout } = useUserStore()

  const handleLogout = () => {
    logout()
    // Здесь будет редирект на страницу входа
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Профиль</h1>
        </div>
      </header>

      {/* Profile Info */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-card border border-border rounded-xl p-6 text-center">
          <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
            <User className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">{profile?.name || 'Гость'}</h2>
          <p className="text-muted-foreground mb-4">{profile?.email || 'email@example.com'}</p>
          <div className="flex justify-center gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{profile?.level || 'A1'}</p>
              <p className="text-sm text-muted-foreground">Уровень</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{profile?.streak || 0}</p>
              <p className="text-sm text-muted-foreground">Дней подряд</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-500">{profile?.xp || 0}</p>
              <p className="text-sm text-muted-foreground">XP</p>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Selection */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Palette className="w-6 h-6" />
          Тема оформления
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {availableThemes.map(t => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`p-4 rounded-lg border-2 transition ${
                theme === t.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
              }`}
            >
              <div
                className="w-8 h-8 rounded-full mx-auto mb-2"
                style={{ backgroundColor: t.color }}
              />
              <p className="text-sm font-medium">{t.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Settings */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-bold mb-4">Настройки</h2>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <Link
            href="/profile/settings"
            className="flex items-center justify-between p-4 border-b border-border hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-muted-foreground" />
              <span>Аккаунт</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
          <Link
            href="/profile/notifications"
            className="flex items-center justify-between p-4 border-b border-border hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span>Уведомления</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
          <Link
            href="/profile/stats"
            className="flex items-center justify-between p-4 hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-3">
              <Palette className="w-5 h-5 text-muted-foreground" />
              <span>Статистика</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
        </div>
      </section>

      {/* Logout */}
      <section className="container mx-auto px-4 py-6">
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full border-destructive text-destructive hover:bg-destructive/10"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Выйти
        </Button>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-pb">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-around">
            {[
              { icon: User, label: 'Уроки', href: '/dashboard' },
              { icon: User, label: 'Голос', href: '/voice' },
              { icon: User, label: 'Чат', href: '/chat' },
              { icon: User, label: 'Профиль', href: '/profile' },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center py-2 px-4 transition ${
                  item.href === '/profile'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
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
