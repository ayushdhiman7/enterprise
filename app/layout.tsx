import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GammaSweep - Social Sweepstakes & Gaming Infrastructure',
  description: 'B2B SaaS platform for social sweepstakes and gaming infrastructure',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
