'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState('teacher')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }
    toast.success('Welcome back to Pinnacle! 🎉')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-dark via-royal to-[#1e4ab5] flex flex-col items-center justify-center px-4">
      <Link href="/" className="flex items-center gap-3 mb-8">
        <div className="w-14 h-14 rounded-full bg-pinnacle-gold flex items-center justify-center font-display font-black text-royal-dark text-2xl border-3 border-white/30">P</div>
        <div>
          <div className="font-display font-bold text-white text-xl leading-none">Pinnacle Educational Centre</div>
          <div className="text-yellow-400 text-[11px] tracking-widest uppercase mt-1">Veritas et Virtus · EST 2009</div>
        </div>
      </Link>

      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="bg-royal px-7 py-5">
          <h1 className="font-display text-[22px] font-bold text-white">Welcome Back 👋</h1>
          <p className="text-white/60 text-[13px] mt-1">Sign in to your Pinnacle account</p>
        </div>
        <form onSubmit={handleLogin} className="p-7 flex flex-col gap-4">
          <div>
            <label className="label">Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} className="input">
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
              <option value="parent">Parent</option>
              <option value="school_admin">School Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
          </div>
          <div>
            <label className="label">Email / Student ID</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="input" placeholder="e.g. owusu@pinnacle.edu.gh" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="input" placeholder="••••••••" required />
          </div>
          <button type="submit" disabled={loading}
            className="btn-primary w-full py-3 text-[15px] mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
          <p className="text-center text-[13px] text-gray-500">
            No account?{' '}
            <Link href="/auth/register" className="text-royal font-semibold hover:text-crimson transition-colors">Register here</Link>
          </p>
          <div className="border-t border-gray-100 pt-4">
            <p className="text-center text-[11px] text-gray-400 font-semibold uppercase tracking-wide mb-3">Quick Access</p>
            <div className="grid grid-cols-2 gap-2">
              <Link href="/play"
                className="text-center py-2.5 rounded-xl bg-crimson/10 text-crimson text-[13px] font-bold hover:bg-crimson hover:text-white transition-all">
                🎮 Join Game (PIN)
              </Link>
              <Link href="/dashboard"
                className="text-center py-2.5 rounded-xl bg-royal-pale text-royal text-[13px] font-bold hover:bg-royal hover:text-white transition-all">
                📊 Teacher Demo
              </Link>
            </div>
          </div>
        </form>
      </div>
      <Link href="/" className="mt-6 text-white/50 text-[12px] hover:text-white transition-colors">← Back to home</Link>
    </div>
  )
}
