import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Product Image Generator',
  description: 'Create stunning product images in seconds',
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
