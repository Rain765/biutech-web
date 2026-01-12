import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '比优科技 - BiYouTech',
  description: '专注于为海外市场提供产品设计、开发、落地及技术支持等服务',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
