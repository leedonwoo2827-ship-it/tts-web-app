import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TTS - Text to Speech',
  description: '로컬 오프라인 텍스트 음성 변환기',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
