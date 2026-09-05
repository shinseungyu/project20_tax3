import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export const metadata: Metadata = {
  title: "사이트 소개",
  description:
    "해외직구 관세계산기(importtaxcalc.com)는 실시간 환율로 관세·부가세를 계산하고 면세 한도·통관 절차·품목별 세율 정보를 정리해 제공하는 개인 운영 정보 사이트입니다.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "사이트 소개 | 해외직구 관세계산기",
    description: "관세 계산기와 직구 세금 가이드를 제공하는 importtaxcalc.com을 소개합니다.",
    url: "/about",
  },
}

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-gradient-to-b from-indigo-50 to-white py-12 lg:py-16">
        <div className="mx-auto max-w-[800px] px-4 lg:px-8">
          <nav aria-label="breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-400">
            <Link href="/" className="transition-colors hover:text-indigo-500">홈</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-gray-600">사이트 소개</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            사이트 소개
          </h1>
          <p className="text-sm text-gray-400">해외직구 관세계산기 · importtaxcalc.com</p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[800px] space-y-12 px-4 leading-relaxed text-gray-600 lg:px-8">
          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              어떤 사이트인가요?
            </h2>
            <p>
              해외직구를 하다 보면 결제 단계에서는 알 수 없던 세금이 물건이 들어올 때 따라옵니다.
              이 사이트는 <strong>주문하기 전에 예상 세액을 미리 확인할 수 있게</strong> 만든 계산기와,
              그 계산이 왜 그렇게 나오는지 설명하는 정보 글로 이루어져 있습니다.
            </p>
            <p className="mt-4">
              계산기는 7개국(미국·일본·중국·홍콩·호주·유럽·영국) 통화의 실시간 환율을 반영하고,
              13개 대분류 품목별 관세율을 적용해 관세와 부가세를 함께 산출합니다.
            </p>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              이런 정보를 다룹니다
            </h2>
            <ul className="list-inside list-disc space-y-2">
              <li><strong>과세가격(CIF)</strong> 산정 방식과 관세·부가세 계산 순서</li>
              <li>국가별 <strong>면세 한도</strong>($200/$150)와 목록통관·수입신고의 차이</li>
              <li>금액과 무관하게 과세되는 <strong>목록통관 배제 품목</strong></li>
              <li>화장품·유아용품·의류·가전·주류 등 <strong>품목별 관세율</strong></li>
              <li><strong>합산과세</strong> 적용 조건과 주문을 나눌 때의 주의점</li>
            </ul>
            <p className="mt-4">
              주제별 가이드는 <Link href="/customs-guide" className="text-indigo-600 hover:underline">관부가세 가이드</Link>,
              {" "}<Link href="/tax-exemption" className="text-indigo-600 hover:underline">면세 한도 가이드</Link>,
              {" "}<Link href="/country-guide" className="text-indigo-600 hover:underline">국가별 가이드</Link>,
              {" "}<Link href="/japan-guide" className="text-indigo-600 hover:underline">일본 직구 가이드</Link>,
              {" "}<Link href="/liquor-guide" className="text-indigo-600 hover:underline">주류 관세 가이드</Link>에 정리되어 있고,
              실무에서 부딪히는 개별 주제는 <Link href="/board" className="text-indigo-600 hover:underline">직구 정보 게시판</Link>에서 볼 수 있습니다.
            </p>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              정보의 신뢰성과 한계
            </h2>
            <p>
              모든 내용은 관세청 등이 공개한 자료와 고시 기준을 바탕으로 이해하기 쉽게 재구성한 것입니다.
              다만 면세 한도와 품목별 세율, 목록통관 배제 품목은 <strong>정책과 고시에 따라 변경될 수 있습니다.</strong>
            </p>
            <p className="mt-4">
              또한 계산기 결과는 참고용 추정치입니다. 실제 부과 세액은 통관 시점의 세관 고시 환율,
              품목분류(HS Code) 결정, 국제 운임·보험료 반영 여부, 합산과세 적용 등에 따라 달라지며
              <strong> 최종 판단은 세관에 있습니다.</strong> 금액이 큰 주문이라면 통관 전에 관세청이나 관세사를 통해
              최신 기준을 확인하시기 바랍니다.
            </p>
          </div>

          <div>
            <h2 className="mb-4 border-b border-gray-200 pb-2 text-xl font-bold text-gray-900">
              운영 주체
            </h2>
            <p>
              본 사이트는 <strong>개인이 운영</strong>하는 정보 제공 목적의 웹사이트입니다.
              회원가입 없이 무료로 이용할 수 있으며, 서버 운영과 환율·세율 자료 갱신 비용을 충당하기 위해
              Google AdSense 광고가 게재됩니다.
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2">
              <li><strong>운영:</strong> 해외직구 관세계산기 운영자 (개인)</li>
              <li>
                <strong>문의:</strong>{" "}
                <a href="mailto:tlsfkaus0711@gmail.com" className="text-indigo-600 hover:underline">
                  tlsfkaus0711@gmail.com
                </a>
              </li>
            </ul>
            <p className="mt-6">
              문의는 <Link href="/contact" className="text-indigo-600 hover:underline">연락처 페이지</Link>를,
              개인정보 처리에 관한 내용은 <Link href="/privacy-policy" className="text-indigo-600 hover:underline">개인정보 처리방침</Link>을 참고해 주세요.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
