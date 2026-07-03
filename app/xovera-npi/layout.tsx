import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './xovera-npi.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NPI Case Study — Xovera',
  description:
    '486 leads booked in 4 weeks. See how Xovera turned Newtown Performance Institute\'s leaking funnel into a paying machine — automatically.',
  icons: {
    icon: '/brand/voxility-icon.svg',
    shortcut: '/brand/voxility-icon.svg',
  },
}

export default function XoveraNpiLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={inter.variable}
      style={{ fontFamily: 'var(--font-inter), Inter, ui-sans-serif, system-ui, sans-serif' }}
    >
      {children}
    </div>
  )
}
