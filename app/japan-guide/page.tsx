"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ChevronRight, 
  ShoppingBag, 
  MapPin, 
  ShieldAlert, 
  Info,
  ArrowLeft,
  Coins,
  Gem,
  Store,
  PackageCheck
} from "lucide-react";

// --- 데이터 ------------------------------------------------------------------
const TABS = [
  { id: "1", label: "기초 지식", icon: <Coins className="w-4 h-4" /> },
  { id: "2", label: "인기 품목", icon: <Gem className="w-4 h-4" /> },
  { id: "3", label: "추천 쇼핑몰", icon: <Store className="w-4 h-4" /> },
  { id: "4", label: "배송대행지", icon: <MapPin className="w-4 h-4" /> },
  { id: "5", label: "통관 주의사항", icon: <ShieldAlert className="w-4 h-4" /> },
];

function JapanGuideContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("1");

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && TABS.find(t => t.id === tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (id: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", id);
    router.push(`?${params.toString()}`, { scroll: false });
    setActiveTab(id);
  };

  return (
    <div className="mx-auto max-w-[800px] px-4 py-8 lg:py-12">
      {/* 브레드크럼 */}
      <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-indigo-500 transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" /> 홈
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-600 font-medium font-noto-sans-kr">일본 직구 가이드</span>
      </nav>

      <div className="mb-10">
        <span className="inline-block text-xs font-semibold text-rose-500 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full mb-3">
          Direct Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          일본 직구 완벽 공략법
          <span className="block text-xl sm:text-2xl font-bold text-rose-500 mt-1">
            2026년 엔저 시대 스마트한 쇼핑 가이드
          </span>
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          가까우면서도 먼 나라 일본, 같은 아시아권이지만 통관 방식과 전압 등 챙겨야 할 요소가 많습니다. 
          핵심 5가지 탭으로 나누어 일본 직구의 모든 것을 알려드립니다.
        </p>
      </div>

      {/* 탭 인터페이스 */}
      <div className="flex overflow-x-auto gap-2 mb-8 pb-2 no-scrollbar border-b border-gray-100">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl text-sm font-bold whitespace-nowrap transition-all
              ${activeTab === tab.id 
                ? "bg-rose-500 text-white shadow-lg shadow-rose-100 -translate-y-1" 
                : "bg-gray-50 text-gray-400 hover:bg-gray-100"}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* 탭 개별 콘텐츠 */}
      <div className="min-h-[400px] animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === "1" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Coins className="text-rose-500" /> 일본 직구 기초 & 면세 한도
            </h2>
            <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100">
              <h3 className="font-bold text-rose-800 mb-3">핵심 체크 포인트</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2">
                  <PackageCheck className="w-5 h-5 text-rose-400 flex-shrink-0" />
                  <span><strong>면세 한도:</strong> 일본은 미국 외 국가에 해당하여 <strong>미화 $150</strong>까지 면세됩니다. 엔화 기준이 아닌 달러 환산 기준임을 잊지 마세요.</span>
                </li>
                <li className="flex gap-2">
                  <PackageCheck className="w-5 h-5 text-rose-400 flex-shrink-0" />
                  <span><strong>목록통관 vs 일반통관:</strong> 대부분의 의류, 신발 등은 목록통관이지만 의약품, 가공식품이 포함되면 일반통관으로 분류됩니다.</span>
                </li>
              </ul>
            </div>
            <p className="text-gray-600 leading-relaxed">
              최근 역대급 엔저 현상으로 인해 일본 직구가 그 어느 때보다 유리해졌습니다. 
              $150 한도를 엔화로 환산하면 (환율에 따라 다르지만) 약 21,000엔~23,000엔 정도의 여유가 생깁니다.
            </p>
          </div>
        )}

        {activeTab === "2" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Gem className="text-rose-500" /> 일본 직구 추천 인기 품목
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <p className="font-bold text-gray-800 mb-2">🥃 위스키 (산토리/히비키)</p>
                <p className="text-xs text-gray-500 leading-relaxed">주류세가 한국에 비해 저렴하여 가장 인기가 높습니다. 면세 범위를 넘더라도 한국 소매가보다 저렴한 경우가 많습니다.</p>
              </div>
              <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <p className="font-bold text-gray-800 mb-2">👕 패션 (꼼데가르송/포터)</p>
                <p className="text-xs text-gray-500 leading-relaxed">일본 현지 브랜드 제품은 한국 대비 30~50% 저렴하게 득템할 수 있습니다. 꼼데가르송 티셔츠나 요시다 포터 가방이 대표적입니다.</p>
              </div>
              <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <p className="font-bold text-gray-800 mb-2">🧴 드럭스토어 (의약품/화장품)</p>
                <p className="text-xs text-gray-500 leading-relaxed">카베진, 동전파스, 휴로링 등 한국인 단골 품목들이 많습니다. 단, 의약품은 통관 시 1인당 최대 6개까지만 가능한 점 주의!</p>
              </div>
              <div className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                <p className="font-bold text-gray-800 mb-2">🔌 가전 & 피규어</p>
                <p className="text-xs text-gray-500 leading-relaxed">발뮤다, 파나소닉 등 프리미엄 가전과 애니메이션 굿즈 등 매니악한 품목들이 일본 직구의 꽃입니다.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "3" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Store className="text-rose-500" /> 일본 직구 주요 쇼핑몰
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div>
                  <p className="font-bold text-gray-800">아마존 재팬 (Amazon JP)</p>
                  <p className="text-xs text-gray-400">가장 쉽고 직관적인 인터페이스. 한국 카드 결제가 매우 잘 됩니다.</p>
                </div>
                <Link href="https://www.amazon.co.jp" target="_blank" className="text-rose-500 font-bold hover:underline">방문하기</Link>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div>
                  <p className="font-bold text-gray-800">라쿠텐 (Rakuten)</p>
                  <p className="text-xs text-gray-400">일본 최대 규모의 몰. 포인트 혜택이 좋아 일본어 실력이 있다면 유리합니다.</p>
                </div>
                <Link href="https://www.rakuten.co.kr" target="_blank" className="text-rose-500 font-bold hover:underline">방문하기</Link>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <div>
                  <p className="font-bold text-gray-800">메르카리 (Mercari)</p>
                  <p className="text-xs text-gray-400">일본판 번개장터/당근마켓. 한정판 피규어나 빈티지 포터 구매 시 필수입니다.</p>
                </div>
                <Link href="https://jp.mercari.com" target="_blank" className="text-rose-500 font-bold hover:underline">방문하기</Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "4" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <MapPin className="text-rose-500" /> 배송대행지(배대지) 활용 팁
            </h2>
            <p className="text-gray-600 leading-relaxed">
              일본 쇼핑몰들은 해외 직배송을 지원하지 않는 경우가 많습니다. 이때 '배대지'라 불리는 배송대행지를 이용해야 합니다.
            </p>
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">💡 배대지 이용 순서</h3>
              <ol className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold mt-1">1</span>
                  <span>배대지 서비스 가입 후 나만의 일본 현지 주소를 받습니다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold mt-1">2</span>
                  <span>쇼핑몰에서 결제 시 주소지에 배대지 주소를 입력합니다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold mt-1">3</span>
                  <span>쇼핑몰에서 배송이 시작되면 배대지 홈페이지에 '배송대행 신청서'를 작성합니다.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold mt-1">4</span>
                  <span>배대지에 물건이 도착하면 배송비를 결제하고 한국으로 받습니다.</span>
                </li>
              </ol>
            </div>
          </div>
        )}

        {activeTab === "5" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <ShieldAlert className="text-rose-500" /> 일본 직구 가전/의약품 주의사항
            </h2>
            <div className="space-y-4">
              <div className="p-5 bg-red-50 rounded-2xl border border-red-100">
                <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">⚡ 전압 주의 (110V)</h3>
                <p className="text-sm text-red-700 leading-relaxed">
                  일본 가전은 대부분 110V 전용입니다. 프리볼트 제품이 아니라면 '강압기(변압기)'가 별도로 필요하며, 단순 돼지코 변환기만으로는 고장이 날 수 있으니 반드시 확인하세요.
                </p>
              </div>
              <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
                <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">💊 의약품/건기식 제한</h3>
                <p className="text-sm text-amber-700 leading-relaxed">
                  일본 드럭스토어 제품은 1인당 최대 <strong>6개</strong>까지만 자가사용 목적으로 통관이 가능합니다. 초과 시 전량 폐기되거나 통관이 지연될 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-16 p-8 bg-gray-50 rounded-3xl border border-gray-100 text-center">
        <h3 className="font-bold text-gray-800 mb-2">일본 직구 예상 세금을 미리 계산해보세요</h3>
        <p className="text-sm text-gray-400 mb-6">구매 국가를 '일본'으로 설정하고 정확한 예상 세액을 확인하세요.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-rose-500 text-white font-bold py-3 px-8 rounded-2xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-100">
          직구 계산기 사용하기
        </Link>
      </div>
    </div>
  );
}

export default function JapanGuidePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">로딩 중...</div>}>
      <JapanGuideContent />
    </Suspense>
  );
}
