"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 lg:px-8"
        aria-label="메인 내비게이션"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground"
          aria-label="2026 해외직구 관세계산기 홈"
        >
          <img src="/favicon.ico" alt="로고" className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight">
            관세계산기
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 md:flex" role="list">
          <li>
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary transition-all font-bold"
            >
              계산기 홈
            </Link>
          </li>
          <li>
            <Link
              href="/japan-guide"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-rose-500 font-semibold"
            >
              일본 직구
            </Link>
          </li>
          <li>
            <Link
              href="/liquor-guide"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-amber-600 font-semibold"
            >
              주류 관세
            </Link>
          </li>
          <li>
            <Link
              href="/customs-guide"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-indigo-600 font-semibold"
            >
              관세 가이드
            </Link>
          </li>
          <li>
            <Link
              href="/board"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-emerald-600 font-semibold"
            >
              직구 정보
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="메뉴 열기"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card px-4 pb-6 pt-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <ul className="flex flex-col gap-4" role="list">
            <li>
              <Link
                href="/"
                className="block text-base font-bold text-foreground hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                계산기 홈
              </Link>
            </li>
            <li className="border-t border-gray-100 pt-3">
              <Link
                href="/japan-guide"
                className="block text-base font-semibold text-rose-500 hover:opacity-80"
                onClick={() => setMobileMenuOpen(false)}
              >
                 🇯🇵 일본 직구 가이드
              </Link>
            </li>
            <li>
              <Link
                href="/liquor-guide"
                className="block text-base font-semibold text-amber-600 hover:opacity-80"
                onClick={() => setMobileMenuOpen(false)}
              >
                 🥃 주류 관세 가이드
              </Link>
            </li>
            <li>
              <Link
                href="/customs-guide"
                className="block text-base font-semibold text-indigo-600 hover:opacity-80"
                onClick={() => setMobileMenuOpen(false)}
              >
                 📚 관세 정보 센터
              </Link>
            </li>
            <li>
              <Link
                href="/board"
                className="block text-base font-semibold text-emerald-600 hover:opacity-80"
                onClick={() => setMobileMenuOpen(false)}
              >
                 📝 직구 정보 게시판
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
