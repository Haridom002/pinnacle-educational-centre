'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/create', label: 'Create', icon: '✏️' },
  { href: '/discover', label: 'Discover', icon: '🔍' },
  { href: '/library', label: 'My Library', icon: '📚' },
  { href: '/play', label: 'Play', icon: '🎮' },
  { href: '/assign', label: 'Assign', icon: '📤' },
  { href: '/reports', label: 'Reports', icon: '📈' },
  { href: '/attendance', label: 'Attendance', icon: '📋' },
  { href: '/lessons', label: 'Lessons', icon: '📖' },
  { href: '/admin', label: 'Admin', icon: '⚙️' },
  { href: '/student', label: 'Student View', icon: '🧑‍🎓' },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen flex flex-col">
      {/* TOP NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-[60px] bg-[#102570] flex items-center px-5 shadow-xl">
        <Link href="/" className="flex items-center gap-2.5 mr-6 shrink-0">
          <div className="w-9 h-9 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark text-lg border-2 border-white/20">P</div>
          <div>
            <div className="font-display font-bold text-white text-[13px] leading-none">Pinnacle</div>
            <div className="text-yellow-400 text-[9px] tracking-widest uppercase">Veritas et Virtus · EST 2009</div>
          </div>
        </Link>
        <div className="flex-1 flex items-center gap-0.5 overflow-x-auto no-scrollbar">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className={cn(
                'px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all',
                pathname === l.href
                  ? 'bg-crimson text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}>
              {l.icon} {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-3 shrink-0">
          <Link href="/auth/login" className="px-3 py-1.5 rounded-lg border border-white/30 text-white text-[13px] font-semibold hover:bg-white/10 transition-all">Log In</Link>
          <Link href="/create" className="px-4 py-1.5 rounded-lg bg-pinnacle-gold text-royal-dark text-[13px] font-bold hover:brightness-110 transition-all">+ Create</Link>
          <div className="w-8 h-8 rounded-full bg-royal-light border-2 border-pinnacle-gold flex items-center justify-center text-xs font-bold text-white cursor-pointer">KO</div>
        </div>
      </nav>
      <div className="pt-[60px] flex-1">{children}</div>
    </div>
  )
}
