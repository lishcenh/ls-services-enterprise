import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LS Services Enterprise — Accounting for SMEs',
  description:
    'Professional accounting, bookkeeping, tax filing, and payroll services tailored for small and medium businesses.',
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
