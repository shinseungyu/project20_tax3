import type { Metadata } from "next"
import { Noto_Sans_KR } from "next/font/google"
import Script from 'next/script';
import { Analytics } from "@vercel/analytics/next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import "./globals.css"

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans-kr",
})

export const metadata: Metadata = {
  title: {
    default: "관세 계산기 - 2026 해외직구 관부가세 실시간 환율 계산기",
    template: "%s | 2026 해외직구 관세 계산기",
  },
  description:
    "2026년 최신 해외직구 관세 계산기. 실시간 환율을 반영하여 관세, 부가세를 정확하게 계산하세요. 목록통관, 일반통관 예상 세액 조회 및 직구 세금 완벽 가이드 제공.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://importtaxcalc.com'),
  alternates: {
    canonical: '/',
  },
  keywords: [
    "관세 계산기",
    "관세계산기",
    "해외직구 관세 계산기",
    "2026 관세 계산기",
    "직구 관세 계산기",
    "관부가세 계산기",
    "실시간 환율 관세",
    "관세청 고시환율",
    "해외직구 세금 계산",
    "직구 면세 한도",
    "목록통관 일반통관 차이",
  ],
  openGraph: {
    title: "2026 해외직구 관세 계산기 | 실시간 관부가세 계산 및 가이드",
    description:
      "실시간 환율을 반영한 가장 정확한 관세 계산기. 2026년 최신 직구 세금 정보와 면세 기준을 확인하세요.",
    url: '/',
    type: "website",
    locale: "ko_KR",
    siteName: "2026 해외직구 관세 계산기",
    images: [
      {
        url: 'https://importtaxcalc.com/thumb.webp',
        width: 1200,
        height: 630,
        alt: '2026 해외직구 관세 계산기 썸네일',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2026 해외직구 관세 계산기 | 실시간 환율 및 관부가세 확인",
    description:
      "실시간 환율을 반영하여 면세 기준과 관부가세를 정확히 계산해보세요. 직구 세금 정복 도구.",
    images: ['https://importtaxcalc.com/thumb.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  // verification.google 에 '여기에_구글_인증코드_입력' 이라는 플레이스홀더가 들어 있었다.
  // 그대로 렌더되면 google-site-verification 메타태그에 쓰레기 값이 실린다.
  // 실제 코드를 받으면 그때 되살린다.
  other: {
    "google-adsense-account": "ca-pub-5378247298190063"
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': '2026 관세 계산기',
    'description': '2026년 최신 해외직구 관세 및 부가가치세를 실시간 환율로 계산하는 무료 도구입니다.',
    'operatingSystem': 'All',
    'applicationCategory': 'FinanceApplication',
    'offers': {
      '@type': 'Offer',
      'id': 'free',
      'price': '0',
      'priceCurrency': 'KRW',
      'availability': 'https://schema.org/InStock'
    },
    'url': process.env.NEXT_PUBLIC_SITE_URL || 'https://importtaxcalc.com',
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': '해외직구 관세 계산하는 방법',
    'description': '관세 계산기를 활용하여 해외직구 시 발생하는 세금을 3단계로 계산하는 방법입니다.',
    'step': [
      {
        '@type': 'HowToStep',
        'name': '구매 국가 및 통화 선택',
        'itemListElement': [{
          '@type': 'HowToDirection',
          'text': '미국, 일본, 중국 등 직구한 국가를 선택합니다.'
        }]
      },
      {
        '@type': 'HowToStep',
        'name': '물품 가격 입력',
        'itemListElement': [{
          '@type': 'HowToDirection',
          'text': '현지 통화 기준 결제 금액을 입력합니다. 실시간 환율이 자동 적용됩니다.'
        }]
      },
      {
        '@type': 'HowToStep',
        'name': '품목 카테고리 선택',
        'itemListElement': [{
          '@type': 'HowToDirection',
          'text': '의류, 가전, 식품 등 해당 품목을 선택하면 관세율이 적용되어 최종 세액이 산출됩니다.'
        }]
      }
    ]
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        'name': '미국 직구 시 면세 한도는 왜 $200인가요?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '한미 FTA 및 목록통관 기준에 따라 미국에서 발송되는 물품 중 자가 사용 목적의 일부 품목은 $200 USD까지 면세 혜택을 받습니다. 그 외 국가(일본, 중국, 유럽 등)는 $150 USD가 기준입니다.'
        }
      },
      {
        '@type': 'Question',
        'name': '합산과세를 피하는 가장 좋은 방법은 무엇인가요?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '입항일이 겹치지 않게 하는 것이 핵심입니다. 앞선 주문이 통관 완료된 것을 확인하고 다음 주문을 하는 것이 가장 안전합니다.'
        }
      },
      {
        '@type': 'Question',
        'name': '영양제나 비타민 직구 시 주의사항은?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': '건강기능식품은 1인당 최대 6병까지만 통관이 허용됩니다. 초과분은 폐기되거나 반송 처리될 수 있습니다.'
        }
      }
    ]
  };

  return (
    <html lang="ko">
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
        <Script
          id="howto-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
          strategy="beforeInteractive"
        />
        <Script
          id="faq-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          strategy="beforeInteractive"
        />
        <meta name="naver-site-verification" content="ce84854b602c853b40e9685f63bd9fa5e7f1eba8" />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0MBXYNK6XV"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0MBXYNK6XV');
          `}
        </Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5378247298190063"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${notoSansKR.variable} font-sans antialiased`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
