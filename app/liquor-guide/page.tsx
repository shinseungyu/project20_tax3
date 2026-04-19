"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ChevronRight, 
  Wine, 
  Table, 
  HelpCircle, 
  BadgeCheck,
  ArrowLeft,
  Calculator,
  Beer,
  Truck,
  GlassWater
} from "lucide-react";

// --- 데이터 ------------------------------------------------------------------
const TABS = [
  { id: "1", label: "세금 구조", icon: <Calculator className="w-4 h-4" /> },
  { id: "2", label: "위스키/브랜디", icon: <GlassWater className="w-4 h-4" /> },
  { id: "3", label: "와인/사케", icon: <Wine className="w-4 h-4" /> },
  { id: "4", label: "1병 면세 팁", icon: <BadgeCheck className="w-4 h-4" /> },
  { id: "5", label: "사이트 & 배송", icon: <Truck className="w-4 h-4" /> },
];

function LiquorGuideContent() {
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
        <span className="text-gray-600 font-medium font-noto-sans-kr">주류 직구 가이드</span>
      </nav>

      <div className="mb-10">
        <span className="inline-block text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full mb-3">
          Special Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          주류 관세 및 직구 완벽 가이드
          <span className="block text-xl sm:text-2xl font-bold text-amber-600 mt-1">
            위스키부터 와인까지 세금 폭탄 피하는 법
          </span>
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          주류는 일반 물품과 달리 관세 외에도 주세, 교육세 등 여러 세금이 중첩되어 부과됩니다. 
          내가 주문한 술 한 병에 세금이 얼마나 붙을지, 5개 탭으로 정확하게 정리했습니다.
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
                ? "bg-amber-600 text-white shadow-lg shadow-amber-100 -translate-y-1" 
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
              <Calculator className="text-amber-600" /> 주류 세금의 4단계 구조
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              주류를 수입할 때 부과되는 세금은 아래와 같이 층층이 쌓이는 방식입니다.
            </p>
            <div className="space-y-3">
              {[
                { label: "1. 관세", desc: "물품 가격(CIF)에 품목별 관세율(대부분 15~20%)을 곱합니다." },
                { label: "2. 주세", desc: "(물품 가격 + 관세)에 주종별 주세율(위스키 72%, 와인 30%)을 곱합니다." },
                { label: "3. 교육세", desc: "주세액의 일정 비율(주세가 70% 초과 시 30%, 이하 시 10%)이 부과됩니다." },
                { label: "4. 부가가치세", desc: "(물품 가격 + 관세 + 주세 + 교육세)의 10%가 부과됩니다." },
              ].map((step, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white border border-gray-200 rounded-2xl shadow-sm">
                   <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs flex-shrink-0">{i+1}</div>
                   <div>
                     <p className="font-bold text-gray-800 text-sm">{step.label}</p>
                     <p className="text-xs text-gray-500">{step.desc}</p>
                   </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-700">
              <strong>중요:</strong> 이 모든 세금을 합하면 위스키의 경우 물품 가격의 <strong>약 155%</strong>에 달하는 세금이 부과될 수 있습니다.
            </div>
          </div>
        )}

        {activeTab === "2" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <GlassWater className="text-amber-600" /> 위스키/브랜디 (증류주)
            </h2>
            <div className="p-6 bg-white border border-gray-200 rounded-2xl">
              <h3 className="font-bold text-gray-900 mb-4">고율 과세 품목 안내</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm text-gray-600">주세율</span>
                  <span className="font-bold text-rose-500 text-lg">72%</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-sm text-gray-600">교육세율</span>
                  <span className="font-bold text-gray-800 text-lg">30% (주세의 30%)</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-sm text-gray-600">관세율</span>
                  <span className="font-bold text-gray-800 text-lg">20% (기본 기준)</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
              위스키는 한국 내 주류 가격 중 가장 세금 비중이 높은 품목입니다. 다만 엔저나 해외 할인을 이용할 경우, 세금을 다 내더라도 한국 내 소매가보다 3~5만원 이상 저렴한 경우가 많아 직구가 활발합니다.
            </p>
          </div>
        )}

        {activeTab === "3" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Wine className="text-amber-600" /> 와인/사케 (발효주)
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2">🍷 와인 (포도주)</h3>
                <ul className="text-xs text-indigo-700 space-y-1">
                  <li>- 관세: 15% (FTA 적용 시 0%)</li>
                  <li>- 주세: 30%</li>
                  <li>- 교육세: 10% (주세의 10%)</li>
                </ul>
              </div>
              <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100">
                <h3 className="font-bold text-amber-900 mb-2">🍶 사케 (청주)</h3>
                <ul className="text-xs text-amber-800 space-y-1">
                  <li>- 관세: 15%</li>
                  <li>- 주세: 30%</li>
                  <li>- 교육세: 10% (주세의 10%)</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed italic text-center">
              "발효주는 증류주(위스키)보다 세금 부담이 훨씬 적어 부담 없이 직구하기 좋습니다."
            </p>
          </div>
        )}

        {activeTab === "4" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <BadgeCheck className="text-amber-600" /> 1병 면세 혜택 알고 받기
            </h2>
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-3xl text-white">
              <h3 className="font-bold text-xl mb-4">가장 강력한 면세 조건</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                   <div className="text-2xl">☝️</div>
                   <div>
                     <p className="font-bold">1병 (1L 이하)</p>
                     <p className="text-xs text-amber-100 font-medium">용량이 1L를 초과하면 전체 과세 대상입니다.</p>
                   </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                   <div className="text-2xl">💰</div>
                   <div>
                     <p className="font-bold">$400 USD 이하</p>
                     <p className="text-xs text-amber-100 font-medium">$400을 초과하면 면세 혜택이 상실됩니다.</p>
                   </div>
                </div>
              </div>
            </div>
            <div className="p-5 bg-white border-2 border-amber-100 rounded-2xl space-y-3">
               <p className="text-sm text-gray-700 font-bold">⚠️ 주의사항: 완전 면세가 아닙니다!</p>
               <p className="text-xs text-gray-500 leading-relaxed">
                 위 조건 만족 시 <strong>'관세'와 '부가세'만 면제</strong>됩니다. <strong>'주세'와 '교육세'는 여전히 납부</strong>해야 하므로 세금이 0원은 아닙니다. (일반적으로 물품가의 약 30~46% 수준의 주세+교육세 발생)
               </p>
            </div>
          </div>
        )}

        {activeTab === "5" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Truck className="text-amber-600" /> 인기 직구 사이트 & 배송 팁
            </h2>
            <div className="grid gap-3">
              {[
                { name: "Master of Malt", desc: "영국 소재 위스키 성지. 한국 직배송은 비싸지만 물량이 많음." },
                { name: "The Whiskey Exchange", desc: "다양한 위스키와 샘플병 구매 가능. 포장이 매우 튼튼함." },
                { name: "Finest Drinks", desc: "독일 소재 사이트. EU 거점이라 FTA 적용 원산지 증명에 유리." },
                { name: "Sake.com / Rakuten JP", desc: "사케와 리큐르 구매 시 필수 사이트." },
              ].map((site, i) => (
                <div key={i} className="flex flex-col p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <span className="font-bold text-gray-800 text-sm">{site.name}</span>
                  <span className="text-xs text-gray-400 mt-1">{site.desc}</span>
                </div>
              ))}
            </div>
            <div className="p-6 bg-amber-50 rounded-2xl border border-amber-200">
              <h3 className="font-bold text-amber-800 mb-4 flex items-center gap-2">📦 배송 시 체크리스트</h3>
              <ul className="space-y-2 text-xs text-amber-700 list-disc list-inside">
                <li>에어셀(Air Cell) 포장 여부를 꼭 확인하세요.</li>
                <li>유리병 제품 특성상 파손 시 보상 범위를 미리 체크하세요.</li>
                <li>여름철에는 고온으로 인한 변질 우려가 있으니 쿨링 배송 옵션을 고려하세요.</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="mt-16 p-8 bg-gray-50 rounded-3xl border border-gray-100 text-center">
        <h3 className="font-bold text-gray-800 mb-2">내 술 한 병의 예상 세금은?</h3>
        <p className="text-sm text-gray-400 mb-6">주류 품목을 선택하고 관세+주세+교육세+부가세 합계를 확인하세요.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-amber-600 text-white font-bold py-3 px-8 rounded-2xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-100">
          주류 관세 계산기 바로가기
        </Link>
      </div>
    </div>
  );
}

export default function LiquorGuidePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">주류 가이드 로딩 중...</div>}>
      <LiquorGuideContent />
    </Suspense>
  );
}
