import './globals.css'

export const metadata = {
  title: 'ECR-R 애착 유형 테스트 | 과학 기반 성인 애착 진단',
  description: '5분 만에 완료하는 과학적 애착 유형 테스트. 36개 문항으로 당신의 관계 패턴을 분석하고 맞춤형 솔루션을 제공합니다.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
