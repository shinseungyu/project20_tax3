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

          {/* 예전에는 '계산기 홈' 링크 하나뿐이라, 가이드·게시판·운영자 정보로 가는
              내부 링크가 푸터에 전혀 없었다. 페이지마다 도달 경로를 열어둔다. */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <nav aria-label="계산기와 가이드">
              <h3 className="text-sm font-semibold text-foreground">직구 정보</h3>
              <ul className="mt-3 flex flex-col gap-2" role="list">
                <li>
                  <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    계산기 홈
                  </Link>
                </li>
                <li>
                  <Link href="/customs-guide" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    관부가세 가이드
                  </Link>
                </li>
                <li>
                  <Link href="/tax-exemption" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    면세 한도 가이드
                  </Link>
                </li>
                <li>
                  <Link href="/country-guide" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    국가별 가이드
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="주제별 가이드">
              <h3 className="text-sm font-semibold text-foreground">주제별</h3>
              <ul className="mt-3 flex flex-col gap-2" role="list">
                <li>
                  <Link href="/japan-guide" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    일본 직구
                  </Link>
                </li>
                <li>
                  <Link href="/liquor-guide" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    주류 관세
                  </Link>
                </li>
                <li>
                  <Link href="/board" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    직구 정보 게시판
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="사이트 정보">
              <h3 className="text-sm font-semibold text-foreground">사이트</h3>
              <ul className="mt-3 flex flex-col gap-2" role="list">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    사이트 소개
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    연락처
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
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
            © 2026 importtaxcalc.com · 개인 운영 · 문의: tlsfkaus0711@gmail.com
          </p>
        </div>
      </div>
    </footer>
  )
}
