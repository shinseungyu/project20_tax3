import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "연락처",
  description:
    "해외직구 관세계산기(importtaxcalc.com) 운영자 문의 안내입니다. 계산 오류 제보, 세율·면세 기준 갱신 요청, 제휴 문의를 이메일로 받고 있습니다.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "연락처 | 해외직구 관세계산기",
    description: "importtaxcalc.com 운영자에게 문의하는 방법입니다.",
    url: "/contact",
  },
}

export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-b from-indigo-50 to-white py-12 lg:py-16">
        <div className="mx-auto max-w-[800px] px-4 lg:px-8">
          <nav aria-label="breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-400">
            <Link href="/" className="transition-colors hover:text-indigo-500">홈</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-gray-600">연락처</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            연락처
          </h1>
          <p className="text-sm text-gray-400">해외직구 관세계산기 · importtaxcalc.com</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[800px] space-y-12 px-4 leading-relaxed text-gray-600 lg:px-8">
          <div>
            <p>
              계산 결과가 실제 고지서와 다르거나, 세율·면세 기준이 바뀌었는데 반영이 안 된 부분을 발견하셨다면
              알려주세요. 확인 후 계산 로직과 본문을 수정하고 있습니다.
            </p>

            <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <p className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
                <Mail className="h-4 w-4" /> 이메일
              </p>
              <p className="mt-2 text-lg font-bold">
                <a href="mailto:tlsfkaus0711@gmail.com" className="text-indigo-700 hover:underline">
                  tlsfkaus0711@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              이런 문의를 받습니다
            </h2>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <strong>계산 오류 제보</strong> — 예상 세액과 실제 고지액이 다른 경우.
                국가·품목·물품가·배송비를 함께 알려주시면 확인이 빠릅니다.
              </li>
              <li><strong>세율·면세 기준 갱신 요청</strong> — 관세청 고시가 개정되었는데 반영되지 않은 경우</li>
              <li><strong>품목 추가 요청</strong> — 계산기 카테고리에 없는 품목</li>
              <li><strong>콘텐츠 정정 요청</strong> — 글 내용이 현행 제도와 다른 경우</li>
              <li><strong>제휴·광고 문의</strong></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              답변에 걸리는 시간
            </h2>
            <p>
              개인이 운영하는 사이트라 즉시 답변이 어려울 수 있습니다. 보통 영업일 기준 2~3일 안에 회신드리며,
              계산 로직 수정이 필요한 제보는 확인 후 반영까지 며칠이 더 걸릴 수 있습니다.
            </p>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              답변드리기 어려운 문의
            </h2>
            <p>
              본 사이트는 정보 제공을 목적으로 하며, <strong>개별 물품의 통관 대행이나 세액 확정 상담은 제공하지 않습니다.</strong>
              이미 고지서를 받으신 경우에는 통관을 담당한 특송업체·관세사 또는 관세청에 직접 문의하셔야 합니다.
              계산 결과는 참고용 추정치이며, 이를 근거로 한 구매 결정의 결과에 대해서는 책임지지 않습니다.
            </p>
          </div>

          <p>
            사이트 전반에 대한 설명은 <Link href="/about" className="text-indigo-600 hover:underline">사이트 소개</Link>를,
            개인정보 처리에 관한 내용은 <Link href="/privacy-policy" className="text-indigo-600 hover:underline">개인정보 처리방침</Link>을 참고해 주세요.
          </p>
        </div>
      </section>
    </main>
  )
}
