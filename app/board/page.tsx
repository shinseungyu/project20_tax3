import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight, BookOpen } from "lucide-react"
import postsData from "@/data/posts.json"

/**
 * 직구 정보 게시판 목록.
 *
 * 이 사이트에는 원래 게시판 라우트 자체가 없었다. data/posts.json 은 존재했지만
 * 어느 페이지에서도 import 하지 않았고, 내용마저 다른 사이트(청년적금)의 글이 그대로
 * 남아 있었다. 결과적으로 색인 가능한 문서가 계산기 홈 + 가이드 5장뿐이라
 * 검색엔진에게는 "도구 한 개짜리 사이트"로 보였다.
 */

interface Post {
  id: number
  title: string
  date: string
  category: string
  summary: string
  content: string
  tags: string[]
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://importtaxcalc.com"

export const metadata: Metadata = {
  title: "해외직구 정보 게시판 | 관세·면세한도·품목별 세율 정리",
  description:
    "CIF 과세가격, 목록통관 배제 품목, 화장품·유아용품·의류·주류 등 품목별 관세율, 면세 한도와 합산과세까지 해외직구 세금 실무 정보를 정리했습니다.",
  alternates: { canonical: "/board" },
  openGraph: {
    title: "해외직구 정보 게시판 | 관세·면세한도·품목별 세율 정리",
    description: "해외직구 관세와 통관 실무를 주제별로 정리한 글 모음입니다.",
    url: "/board",
    type: "website",
  },
}

const categoryStyle: Record<string, string> = {
  "과세 기준": "bg-indigo-50 text-indigo-700 border-indigo-200",
  "통관 실무": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "품목별 세율": "bg-violet-50 text-violet-700 border-violet-200",
  "면세 한도": "bg-blue-50 text-blue-700 border-blue-200",
  "국가별 정보": "bg-rose-50 text-rose-700 border-rose-200",
  "절세 팁": "bg-amber-50 text-amber-700 border-amber-200",
}

function CategoryBadge({ category }: { category: string }) {
  const cls = categoryStyle[category] ?? "bg-gray-50 text-gray-600 border-gray-200"
  return (
    <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${cls}`}>
      {category}
    </span>
  )
}

export default function BoardPage() {
  const posts = (postsData as Post[]).slice().sort((a, b) => b.date.localeCompare(a.date))

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "해외직구 정보 게시판",
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/board/${p.id}`,
      name: p.title,
    })),
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "직구 정보", item: `${SITE_URL}/board` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <main className="bg-white">
        <section className="bg-gradient-to-b from-indigo-50 to-white py-12 lg:py-16">
          <div className="mx-auto max-w-[800px] px-4 lg:px-8">
            <nav aria-label="breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-400">
              <Link href="/" className="transition-colors hover:text-indigo-500">홈</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-gray-600">직구 정보</span>
            </nav>

            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-500">
              <BookOpen className="h-3.5 w-3.5" /> 직구 정보 센터
            </span>

            <h1 className="mb-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
              해외직구 정보 게시판
            </h1>
            <p className="leading-relaxed text-gray-500">
              과세가격이 어떻게 잡히는지, 어떤 물건이 금액과 무관하게 세금을 무는지,
              품목별 관세율은 어디서 갈리는지. 실제 주문할 때 부딪히는 것들만 모았습니다.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-[800px] px-4 lg:px-8">
            <p className="mb-6 text-sm text-gray-400">
              전체 <strong className="text-gray-700">{posts.length}개</strong> 글
            </p>

            <div className="flex flex-col gap-4">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/board/${post.id}`}
                  className="block rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-indigo-300 hover:shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <CategoryBadge category={post.category} />
                    <span className="text-xs text-gray-400">{post.date}</span>
                  </div>
                  <h2 className="mb-2 text-lg font-bold leading-snug text-gray-900">
                    {post.title}
                  </h2>
                  <p className="mb-4 text-sm leading-relaxed text-gray-500">
                    {post.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-indigo-200 bg-indigo-50 p-6 text-center">
              <p className="mb-3 text-sm font-semibold text-indigo-900">
                내 주문의 예상 세액이 궁금하다면
              </p>
              <Link
                href="/"
                className="inline-block rounded-xl bg-indigo-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-600"
              >
                관부가세 계산기 바로가기
              </Link>
            </div>

            <nav aria-label="관련 가이드" className="mt-10 grid gap-3 sm:grid-cols-2">
              <Link href="/customs-guide" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">관부가세 완벽 가이드</p>
                <p className="mt-1 text-xs text-gray-500">CIF·관세·부가세 계산 구조</p>
              </Link>
              <Link href="/tax-exemption" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">면세 한도 &amp; 과세 기준</p>
                <p className="mt-1 text-xs text-gray-500">국가별 면세 기준과 목록통관</p>
              </Link>
              <Link href="/country-guide" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">국가별 직구 가이드</p>
                <p className="mt-1 text-xs text-gray-500">7개국 면세 한도·쇼핑몰 비교</p>
              </Link>
              <Link href="/liquor-guide" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">주류 관세 가이드</p>
                <p className="mt-1 text-xs text-gray-500">주세·교육세가 붙는 계산 구조</p>
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </>
  )
}
