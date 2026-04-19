import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-[1200px] px-4 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-foreground"
              aria-label="2026 해외직구 관세계산기 홈"
            >
              <img src="/favicon.ico" alt="로고" className="h-6 w-6" />
              <span className="text-lg font-bold tracking-tight">
                해외직구 관세계산기
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-xs">
              예상치 못한 관세와 부과세 폭탄을 사전에 방지! 실시간 환율을 반영하는 정확한 세금 계산기.
            </p>
          </div>

          <nav aria-label="메뉴 링크">
            <h3 className="text-sm font-semibold text-foreground md:text-right">
              바로가기
            </h3>
            <ul className="mt-3 flex gap-4 md:flex-col md:gap-2 md:items-end" role="list">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  계산기 홈
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            본 계산기의 결과는 소수점 계산, 당일 고시 환율 차이, 배송비 변동 등에 따라 실제 부과되는 세액과 조금 다를 수 있습니다.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <Link href="/privacy-policy" className="hover:text-foreground">개인정보 처리방침</Link>
            <Link href="/terms-of-service" className="hover:text-foreground">이용약관</Link>
            <Link href="/cookie-policy" className="hover:text-foreground">쿠키 정책</Link>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            © 2026 importtaxcalc.com · 문의: tlsfkaus0711@gmail.com
          </p>
        </div>
      </div>
    </footer>
  )
}
