import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, ChevronLeft, Calendar, Tag } from "lucide-react"
import postsData from "@/data/posts.json"

/**
 * 글 상세 페이지 — 글마다 정적 URL 을 만든다.
 *
 * 개별 글 URL 이 없으면 사이트맵에 올릴 문서가 계산기 홈과 가이드 몇 장뿐이라,
 * 검색엔진 입장에서는 콘텐츠가 거의 없는 도구 사이트로 보인다.
 * generateStaticParams 로 빌드 시점에 전부 HTML 로 떨어뜨린다.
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

const allPosts = (postsData as Post[]).slice().sort((a, b) => b.date.localeCompare(a.date))

export function generateStaticParams() {
  return (postsData as Post[]).map((p) => ({ id: String(p.id) }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const post = allPosts.find((p) => p.id === Number(id))
  if (!post) return {}

  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: `/board/${post.id}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/board/${post.id}`,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: [{ url: `${SITE_URL}/thumb.webp`, width: 1200, height: 630, alt: post.title }],
    },
  }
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

export default async function BoardPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = allPosts.find((p) => p.id === Number(id))
  if (!post) notFound()

  // 관련 글은 "현재 글 다음 4개"를 순환해 고른다. 고정된 4개를 쓰면 뒤쪽 글들이
  // 목록 페이지에서만 링크를 받아 색인이 잘 붙지 않는다.
  const self = allPosts.findIndex((p) => p.id === post.id)
  const related = Array.from({ length: Math.min(4, allPosts.length - 1) }, (_, k) =>
    allPosts[(self + 1 + k) % allPosts.length]
  )

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "ko-KR",
    keywords: post.tags.join(", "),
    articleSection: post.category,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/board/${post.id}` },
    image: [`${SITE_URL}/thumb.webp`],
    author: { "@type": "Organization", name: "해외직구 관세계산기", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "해외직구 관세계산기",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/thumb.webp` },
    },
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "직구 정보", item: `${SITE_URL}/board` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/board/${post.id}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <main className="bg-white">
        <section className="bg-gradient-to-b from-indigo-50 to-white py-10 lg:py-14">
          <div className="mx-auto max-w-[800px] px-4 lg:px-8">
            <nav aria-label="breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-gray-400">
              <Link href="/" className="transition-colors hover:text-indigo-500">홈</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/board" className="transition-colors hover:text-indigo-500">직구 정보</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-gray-600">{post.category}</span>
            </nav>

            <div className="mb-4">
              <CategoryBadge category={post.category} />
            </div>

            <h1 className="mb-4 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Tag className="h-3.5 w-3.5" /> {post.tags.join(", ")}
              </span>
            </div>
          </div>
        </section>

        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-[800px] px-4 lg:px-8">
            <Link
              href="/board"
              className="mb-8 inline-flex items-center gap-1 text-sm font-semibold text-gray-500 transition-colors hover:text-indigo-600"
            >
              <ChevronLeft className="h-4 w-4" /> 목록으로 돌아가기
            </Link>

            <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-9">
              <p className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm leading-relaxed text-indigo-900">
                {post.summary}
              </p>

              <div className="space-y-2 text-[15px] leading-loose text-gray-700">
                {post.content.split("\n").map((line, i) =>
                  line.trim() === ""
                    ? <br key={i} />
                    : <p key={i} className="whitespace-pre-wrap">{line}</p>
                )}
              </div>
            </article>

            <div className="mt-10 rounded-2xl border border-indigo-200 bg-indigo-50 p-6 text-center">
              <p className="mb-1 text-sm font-bold text-indigo-900">예상 세액을 직접 확인해보세요</p>
              <p className="mb-4 text-xs text-indigo-700/80">
                7개국 실시간 환율 + 품목별 관세율이 자동 적용됩니다.
              </p>
              <Link
                href="/"
                className="inline-block rounded-xl bg-indigo-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-600"
              >
                관부가세 계산기 바로가기
              </Link>
            </div>

            <section className="mt-12">
              <h2 className="mb-5 text-lg font-bold text-gray-800">이런 글도 함께 보세요</h2>
              <div className="flex flex-col gap-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/board/${p.id}`}
                    className="block rounded-xl border border-gray-200 p-4 transition-all hover:border-indigo-300 hover:shadow-sm"
                  >
                    <div className="mb-2">
                      <CategoryBadge category={p.category} />
                    </div>
                    <p className="text-sm font-semibold text-gray-800">{p.title}</p>
                  </Link>
                ))}
              </div>
            </section>

            <nav aria-label="관련 가이드" className="mt-10 grid gap-3 sm:grid-cols-2">
              <Link href="/customs-guide" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">관부가세 완벽 가이드</p>
                <p className="mt-1 text-xs text-gray-500">CIF·관세·부가세 계산 구조</p>
              </Link>
              <Link href="/tax-exemption" className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-indigo-300">
                <p className="text-sm font-bold text-gray-800">면세 한도 &amp; 과세 기준</p>
                <p className="mt-1 text-xs text-gray-500">국가별 면세 기준과 목록통관</p>
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </>
  )
}
