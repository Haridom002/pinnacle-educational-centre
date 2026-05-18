import type { Metadata } from 'next'
import { DM_Sans, Playfair_Display, JetBrains_Mono } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', weight: ['400','700','900'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400','700'] })

export const metadata: Metadata = {
  title: 'Pinnacle Learn · Create · Play',
  description: 'Pinnacle Educational Centre — Interactive Learning, Quizzes, Attendance & School Management',
  keywords: 'Pinnacle Educational Centre, Ghana, interactive learning, quiz, attendance',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="font-sans bg-gray-50 text-gray-900 antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e2340',
              color: '#fff',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: '600',
              borderRadius: '12px',
            },
            success: { iconTheme: { primary: '#18a860', secondary: '#fff' } },
            error: { iconTheme: { primary: '#c0181e', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  )
}
