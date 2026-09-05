import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '이용약관 | 해외직구 관세계산기',
  description: '해외직구 관세계산기(importtaxcalc.com) 서비스의 이용약관입니다.',
  alternates: { canonical: '/terms-of-service' },
}

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-[1200px] px-4 py-16 text-foreground">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">이용약관</h1>
      <p className="mb-12 text-sm text-muted-foreground">최종 업데이트: 2026년 3월 8일</p>

      <div className="space-y-12 leading-relaxed">
        <section>
          <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold">제1조 (목적)</h2>
          <p>본 약관은 <strong>importtaxcalc.com</strong> (이하 &quot;사이트&quot;)이 제공하는 &quot;해외직구 관세 계산기&quot; 서비스의 이용 조건 및 절차, 이용자와 사이트 간의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.</p>
        </section>

        <section>
          <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold">제2조 (서비스의 내용)</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
            <li>해외직구 관세·부가세 예상 세액 자동 계산 서비스</li>
            <li>면세 한도·통관 절차·품목별 관세율 등 해외직구 정보 가이드</li>
            <li>관련 광고 서비스 (Google AdSense)</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold">제3조 (면책 조항)</h2>
          <p>본 사이트에서 제공하는 면세 한도 판정 및 관부가세 계산 결과는 <strong>단순 참고용</strong>이며, 어떠한 법적 효력도 갖지 않습니다. 실제 부과 세액은 통관 시점의 세관 고시 환율, 품목분류(HS Code) 결정, 국제 운임·보험료 반영 여부, 합산과세 적용 등에 따라 달라질 수 있으며 최종 판단은 세관에 있습니다. 계산 결과에 기반한 구매 결정에 대해 본 사이트는 어떠한 책임도 지지 않습니다.</p>
        </section>

        <section>
          <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold">제4조 (이용자의 의무)</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
            <li>서비스를 불법적인 목적으로 이용하는 행위 금지</li>
            <li>본 사이트의 콘텐츠를 무단으로 복제·당 사이트 외 배포하는 행위 금지</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-4 border-b border-border pb-2 text-xl font-bold">제5조 (문의)</h2>
          <p>이메일: <a href="mailto:tlsfkaus0711@gmail.com" className="text-primary hover:underline">tlsfkaus0711@gmail.com</a></p>
        </section>
      </div>
    </main>
  )
}
