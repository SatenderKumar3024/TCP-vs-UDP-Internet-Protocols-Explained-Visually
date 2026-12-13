import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TCP vs UDP | Internet Protocols Explained Visually',
  description: 'Learn TCP and UDP through visual comparisons and interactive transport protocol experiments by Satender Kumar.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
