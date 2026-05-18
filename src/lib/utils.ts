import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-GH', {
    day: 'numeric', month: 'short', year: 'numeric'
  }).format(new Date(date))
}

export function formatTime(date: string | Date): string {
  return new Intl.DateTimeFormat('en-GH', {
    hour: '2-digit', minute: '2-digit'
  }).format(new Date(date))
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

export function generateGamePin(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

export function getScoreBadge(score: number): { label: string; color: string } {
  if (score >= 90) return { label: 'Excellent', color: 'bg-green-100 text-green-700' }
  if (score >= 75) return { label: 'Good', color: 'bg-blue-100 text-blue-700' }
  if (score >= 60) return { label: 'Average', color: 'bg-yellow-100 text-yellow-700' }
  return { label: 'Needs Help', color: 'bg-red-100 text-red-700' }
}

export const ANSWER_COLORS = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12']
export const ANSWER_ICONS = ['▲', '♦', '⬤', '■']

export const SUBJECTS = [
  { name: 'Mathematics', icon: '📐', color: '#1a3a8f' },
  { name: 'Science', icon: '🔬', color: '#18a860' },
  { name: 'English', icon: '📚', color: '#7c3aed' },
  { name: 'Social Studies', icon: '🗺️', color: '#c0181e' },
  { name: 'R.M.E', icon: '🙏', color: '#f4b942' },
  { name: 'ICT', icon: '💻', color: '#0891b2' },
  { name: 'French', icon: '🇫🇷', color: '#e83c42' },
  { name: 'Creative Arts', icon: '🎨', color: '#18a860' },
]
