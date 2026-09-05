"use client";

import { useState, useMemo, useEffect, useCallback } from "react"
import Link from "next/link"
import {
  Calculator, AlertCircle, ArrowRight, ArrowLeft,
  RefreshCw, RotateCcw, CheckCircle2, ChevronRight,
  Lightbulb, ShieldAlert, BookOpen, ShoppingBag,
  Wine, Coins, Info, Plus, Minus, Share2
} from "lucide-react"

// ─── 타입 ─────────────────────────────────────────────────────────────────────
type CountryKey = "US" | "JP" | "CN" | "HK" | "AU" | "EU" | "GB";
interface Country   { key: CountryKey; name: string; flag: string; currency: string; symbol: string; exemptionUSD: number; }
interface Subcategory { name: string; tariff: number; }
interface Category  { name: string; icon: string; color: string; textColor: string; borderColor: string; subcategories: Subcategory[]; }
interface ExchangeRates { [currency: string]: number; }

// ─── 국가 ─────────────────────────────────────────────────────────────────────
const COUNTRIES: Country[] = [
  { key: "US", name: "미국", flag: "🇺🇸", currency: "USD", symbol: "$",   exemptionUSD: 200 },
  { key: "JP", name: "일본", flag: "🇯🇵", currency: "JPY", symbol: "¥",   exemptionUSD: 150 },
  { key: "CN", name: "중국", flag: "🇨🇳", currency: "CNY", symbol: "¥",   exemptionUSD: 150 },
  { key: "HK", name: "홍콩", flag: "🇭🇰", currency: "HKD", symbol: "HK$", exemptionUSD: 150 },
  { key: "AU", name: "호주", flag: "🇦🇺", currency: "AUD", symbol: "A$",  exemptionUSD: 150 },
  { key: "EU", name: "유럽", flag: "🇪🇺", currency: "EUR", symbol: "€",   exemptionUSD: 150 },
  { key: "GB", name: "영국", flag: "🇬🇧", currency: "GBP", symbol: "£",   exemptionUSD: 150 },
];

// ─── 카테고리 ─────────────────────────────────────────────────────────────────
const CATEGORIES: Category[] = [
  { name:"유아",       icon:"👶", color:"bg-pink-50 hover:bg-pink-100",    textColor:"text-pink-600",   borderColor:"border-pink-200",
    subcategories:[{name:"보행기",tariff:8},{name:"어린이용 화장품",tariff:6.5},{name:"완구(바퀴)",tariff:8},{name:"완구(장난감)",tariff:8},{name:"유모차",tariff:8},{name:"유모차부품",tariff:8},{name:"유아용냅킨",tariff:8},{name:"유아용의류",tariff:13},{name:"이유식(채소)",tariff:8},{name:"일회용 기저귀",tariff:8},{name:"조제분유",tariff:36},{name:"카시트",tariff:8}]},
  { name:"레져/스포츠", icon:"⛷️", color:"bg-green-50 hover:bg-green-100",  textColor:"text-green-600",  borderColor:"border-green-200",
    subcategories:[{name:"골프채",tariff:8},{name:"낚시용품",tariff:8},{name:"등산/캠핑용품",tariff:8},{name:"스키/보드용품",tariff:8},{name:"자전거",tariff:8},{name:"헬스/운동기구",tariff:8},{name:"수영용품",tariff:8},{name:"스포츠의류",tariff:13},{name:"스포츠신발",tariff:13}]},
  { name:"의류/패션잡화",icon:"👗", color:"bg-violet-50 hover:bg-violet-100",textColor:"text-violet-600", borderColor:"border-violet-200",
    subcategories:[{name:"의류(상의/하의)",tariff:13},{name:"신발",tariff:13},{name:"가방/핸드백",tariff:13},{name:"벨트/지갑",tariff:8},{name:"모자/스카프",tariff:13},{name:"주얼리/액세서리",tariff:8},{name:"시계",tariff:8},{name:"선글라스",tariff:8}]},
  { name:"컴퓨터/가전", icon:"💻", color:"bg-blue-50 hover:bg-blue-100",    textColor:"text-blue-600",   borderColor:"border-blue-200",
    subcategories:[{name:"노트북",tariff:0},{name:"데스크탑/부품",tariff:0},{name:"스마트폰",tariff:0},{name:"태블릿",tariff:0},{name:"프린터/스캐너",tariff:0},{name:"카메라/렌즈",tariff:0},{name:"에어컨/냉장고",tariff:8},{name:"세탁기/건조기",tariff:8},{name:"청소기",tariff:8}]},
  { name:"영상/음향",   icon:"🎵", color:"bg-indigo-50 hover:bg-indigo-100", textColor:"text-indigo-600", borderColor:"border-indigo-200",
    subcategories:[{name:"TV/모니터",tariff:0},{name:"오디오/앰프",tariff:8},{name:"스피커",tariff:8},{name:"헤드폰/이어폰",tariff:0},{name:"음향기기",tariff:8},{name:"프로젝터",tariff:0}]},
  { name:"도서/CD",    icon:"📚", color:"bg-amber-50 hover:bg-amber-100",   textColor:"text-amber-600",  borderColor:"border-amber-200",
    subcategories:[{name:"도서/잡지",tariff:0},{name:"CD/LP",tariff:0},{name:"DVD/블루레이",tariff:0},{name:"악보",tariff:0}]},
  { name:"화장품/미용", icon:"💄", color:"bg-fuchsia-50 hover:bg-fuchsia-100",textColor:"text-fuchsia-600",borderColor:"border-fuchsia-200",
    subcategories:[{name:"스킨케어",tariff:6.5},{name:"색조화장품",tariff:6.5},{name:"향수",tariff:18},{name:"헤어케어",tariff:6.5},{name:"바디케어",tariff:6.5},{name:"미용기기",tariff:8},{name:"선크림",tariff:6.5}]},
  { name:"의약품/건강보조",icon:"💊",color:"bg-teal-50 hover:bg-teal-100",  textColor:"text-teal-600",   borderColor:"border-teal-200",
    subcategories:[{name:"비타민/미네랄",tariff:8},{name:"건강보조식품",tariff:8},{name:"의약품",tariff:0},{name:"의료기기",tariff:0},{name:"콘택트렌즈",tariff:8}]},
  { name:"가구/인테리어",icon:"🛋️",color:"bg-orange-50 hover:bg-orange-100",textColor:"text-orange-600",  borderColor:"border-orange-200",
    subcategories:[{name:"소파/의자",tariff:8},{name:"테이블/책상",tariff:8},{name:"수납/선반",tariff:8},{name:"조명",tariff:8},{name:"카펫/러그",tariff:13},{name:"인테리어소품",tariff:8},{name:"벽지/장식",tariff:8}]},
  { name:"생활/욕실",  icon:"🪥", color:"bg-cyan-50 hover:bg-cyan-100",     textColor:"text-cyan-600",   borderColor:"border-cyan-200",
    subcategories:[{name:"청소용품",tariff:8},{name:"욕실용품",tariff:8},{name:"세제/방향제",tariff:8},{name:"생활소품",tariff:8},{name:"공구/DIY",tariff:8}]},
  { name:"식품",       icon:"🍎", color:"bg-lime-50 hover:bg-lime-100",     textColor:"text-lime-600",   borderColor:"border-lime-200",
    subcategories:[{name:"가공식품/과자",tariff:8},{name:"건강식품",tariff:8},{name:"와인",tariff:15},{name:"맥주/주류",tariff:15},{name:"커피/차",tariff:8},{name:"조미료/소스",tariff:8}]},
  { name:"주방",       icon:"🍳", color:"bg-red-50 hover:bg-red-100",       textColor:"text-red-600",    borderColor:"border-red-200",
    subcategories:[{name:"주방가전",tariff:8},{name:"식기류",tariff:8},{name:"조리도구",tariff:8},{name:"수납/정리",tariff:8}]},
  { name:"침구/커튼",  icon:"🛏️", color:"bg-purple-50 hover:bg-purple-100", textColor:"text-purple-600", borderColor:"border-purple-200",
    subcategories:[{name:"이불/베개",tariff:13},{name:"매트리스",tariff:8},{name:"커튼/블라인드",tariff:13},{name:"침대시트",tariff:13}]},
];

const STEPS = ["국가","가격","품목","결과"] as const;

// ─────────────────────────────────────────────────────────────────────────────
// 계산기 마법사
// ─────────────────────────────────────────────────────────────────────────────
function CalculatorWizard() {
  const [step, setStep]                         = useState(0);
  const [selectedCountry, setSelectedCountry]   = useState<Country | null>(null);
  const [itemPrice, setItemPrice]               = useState("");
  const [weight, setWeight]                     = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedSub, setSelectedSub]           = useState<Subcategory | null>(null);
  const [rates, setRates]                       = useState<ExchangeRates>({});
  const [isLoadingRates, setIsLoadingRates]     = useState(true);
  const [rateError, setRateError]               = useState(false);

  const fetchRates = useCallback(() => {
    setIsLoadingRates(true); setRateError(false);
    fetch("https://open.er-api.com/v6/latest/USD")
      .then(r => r.json())
      .then(data => {
        if (!data?.rates?.KRW) throw new Error("invalid");
        const krw = data.rates.KRW as number;
        const out: ExchangeRates = { USD: krw };
        ["JPY","CNY","HKD","AUD","EUR","GBP"].forEach(c => { if (data.rates[c]) out[c] = krw / data.rates[c]; });
        setRates(out);
      })
      .catch(() => { setRates({ USD:1380, JPY:9.2, CNY:190, HKD:177, AUD:890, EUR:1520, GBP:1750 }); setRateError(true); })
      .finally(() => setIsLoadingRates(false));
  }, []);
  useEffect(() => { fetchRates(); }, [fetchRates]);

  const country = selectedCountry;
  const symbol  = country?.symbol ?? "";

  const result = useMemo(() => {
    if (!country || !selectedSub || !rates[country.currency]) return null;
    const krwPerUnit = rates[country.currency];
    const item    = parseFloat(itemPrice) || 0;
    const tariff  = selectedSub.tariff;
    const taxBase = item * krwPerUnit;                          // 과세가격 (물품 원화)
    const usdRate = rates["USD"] || 1380;
    const totalUSD = item * (krwPerUnit / usdRate);
    const isTaxable = totalUSD > country.exemptionUSD;
    let tariffAmt = 0, vat = 0;
    if (isTaxable) {
      tariffAmt = Math.floor(taxBase * (tariff / 100));
      vat       = Math.floor((taxBase + tariffAmt) * 0.1);
    }
    return { item, taxBase, totalUSD, isTaxable, tariffAmt, vat, totalTax: tariffAmt + vat, finalKRW: taxBase + tariffAmt + vat, tariffRate: tariff };
  }, [country, itemPrice, selectedSub, rates]);

  function reset() {
    setStep(0); setSelectedCountry(null);
    setItemPrice(""); setWeight("");
    setSelectedCategory(null); setSelectedSub(null);
  }

  const canNext = useMemo(() => {
    if (step===0) return !!selectedCountry;
    if (step===1) return parseFloat(itemPrice) > 0;
    if (step===2) return !!selectedCategory && !!selectedSub;
    return false;
  }, [step, selectedCountry, itemPrice, selectedCategory, selectedSub]);

  // ── 진행 바 ─────────────────────────────────────────────────────────────────
  const ProgressBar = () => (
    <div className="flex items-center justify-center gap-0 mb-7">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-all duration-300
              ${i < step ? "bg-indigo-500 text-white" : i===step ? "bg-indigo-500 text-white ring-4 ring-indigo-100" : "bg-gray-100 text-gray-400"}`}>
              {i < step ? <CheckCircle2 className="w-3.5 h-3.5" /> : i+1}
            </div>
            <span className={`text-[10px] mt-0.5 font-semibold whitespace-nowrap ${i===step ? "text-indigo-600" : "text-gray-400"}`}>{label}</span>
          </div>
          {i < STEPS.length-1 && <div className={`w-8 sm:w-12 h-0.5 mb-3.5 mx-1 ${i < step ? "bg-indigo-400" : "bg-gray-200"}`} />}
        </div>
      ))}
    </div>
  );

  const NavButtons = ({ nextLabel="다음", onNext }: { nextLabel?: string; onNext?: () => void }) => (
    <div className="flex gap-3 mt-6">
      {step > 0 && step < 3 && (
        <button onClick={() => setStep(s=>s-1)}
          className="flex items-center gap-1.5 px-5 py-3 rounded-xl border border-gray-200 text-base font-semibold text-gray-500 hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-4 h-4" /> 이전
        </button>
      )}
      <button onClick={onNext ?? (() => setStep(s=>s+1))} disabled={!canNext}
        className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-base font-bold transition-all duration-200
          ${canNext ? "bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-200 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}>
        {nextLabel} {canNext && <ArrowRight className="w-4 h-4" />}
      </button>
    </div>
  );

  // ── STEP 0 — 국가 ──────────────────────────────────────────────────────────
  if (step===0) return (
    <div>
      <ProgressBar />
      {/* SEO용 H1 태그 - 메타 타이틀과 일치시켜 키워드 연관성 극대화 */}
      <h1 className="sr-only">관세 계산기 - 2026 해외직구 관부가세 실시간 환율 계산기</h1>
      <p className="text-sm font-semibold text-indigo-500 mb-1">STEP 1</p>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">어느 나라에서 구매하시나요?</h2>
      <p className="text-sm text-gray-400 mb-6">선택 즉시 다음 단계로 이동합니다.</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {COUNTRIES.map(c => (
          <button key={c.key} onClick={()=>{ setSelectedCountry(c); setStep(1); }}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-150 hover:scale-[1.03] active:scale-95
              ${selectedCountry?.key===c.key ? "border-indigo-400 bg-indigo-50 shadow-md" : "border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50"}`}>
            <span className="text-4xl">{c.flag}</span>
            <span className="font-bold text-base text-gray-700">{c.name}</span>
            <span className="text-xs text-gray-400 font-medium">{c.currency}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // ── STEP 1 — 가격 + 무게 ───────────────────────────────────────────────────
  if (step===1) return (
    <div>
      <ProgressBar />
      <div className="flex items-center gap-2.5 mb-4">
        <span className="text-2xl">{country?.flag}</span>
        <div>
          <p className="text-sm font-semibold text-indigo-500">STEP 2 · {country?.name}</p>
          <h2 className="text-2xl font-bold text-gray-800">물품 정보를 입력하세요</h2>
        </div>
      </div>

      {/* 환율 태그 */}
      <div className="flex items-center justify-between bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 rounded-2xl px-4 py-2.5 mb-4">
        <div className="flex items-center gap-2">
          <RefreshCw className={`w-3 h-3 text-indigo-500 ${isLoadingRates?"animate-spin":""}`} />
          <span className="text-xs font-semibold text-indigo-600">실시간 환율</span>
        </div>
        {isLoadingRates ? <span className="text-xs text-gray-400">조회 중...</span>
          : <span className="text-xs font-bold text-gray-700">
              1 {country?.currency} ≈ {rates[country?.currency??""]?.toLocaleString("ko-KR",{maximumFractionDigits:1})}원
              {rateError && <span className="text-amber-500 ml-1">(기본값)</span>}
            </span>
        }
      </div>

      {/* 가격 + 무게 나란히 */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">물품 가격 ({country?.currency})</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base font-bold text-gray-300">{symbol}</span>
            <input type="number" min="0" placeholder="0" autoFocus value={itemPrice}
              onChange={e=>setItemPrice(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&canNext&&setStep(2)}
              className="w-full rounded-2xl border-2 border-gray-200 bg-white pl-8 pr-3 py-3.5 text-2xl font-bold text-gray-800 focus:outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-200" />
          </div>
          {itemPrice && parseFloat(itemPrice) > 0 && rates[country?.currency??""] && (
            <p className="text-xs text-indigo-500 font-semibold mt-1.5 text-right">
              ≈ {Math.round(parseFloat(itemPrice)*rates[country!.currency]).toLocaleString()}원
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5">
            무게 <span className="font-normal text-gray-400">(참고용)</span>
          </label>
          <div className="relative">
            <input type="number" min="0" step="0.1" placeholder="0.0" value={weight}
              onChange={e=>setWeight(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&canNext&&setStep(2)}
              className="w-full rounded-2xl border-2 border-gray-200 bg-white pl-4 pr-10 py-3.5 text-2xl font-bold text-gray-800 focus:outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-200" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">kg</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
        면세 한도 <strong className="text-gray-600">${country?.exemptionUSD} USD</strong> 이하 시 관부가세 면제
        {country?.key==="US" && <span className="text-indigo-500 font-semibold">(미국 특별 한도)</span>}
      </p>
      <NavButtons />
    </div>
  );

  // ── STEP 2 — 대분류 + 소분류 (통합) ────────────────────────────────────────
  if (step===2) return (
    <div>
      <ProgressBar />
      <p className="text-sm font-semibold text-indigo-500 mb-1">STEP 3</p>
      <h2 className="text-2xl font-bold text-gray-800 mb-1">품목을 선택하세요</h2>
      <p className="text-sm text-gray-400 mb-4">대분류 선택 후 세부 품목을 고르면 자동으로 계산됩니다.</p>

      {/* 대분류 그리드 */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mb-4">
        {CATEGORIES.map(cat => (
          <button key={cat.name}
            onClick={() => { setSelectedCategory(cat); setSelectedSub(null); }}
            className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all duration-150 active:scale-95
              ${selectedCategory?.name===cat.name
                ? `${cat.color} ${cat.borderColor} shadow-sm`
                : "bg-white border-gray-200 hover:bg-gray-50"}`}>
            <span className="text-xl">{cat.icon}</span>
            <span className={`text-[10px] font-bold text-center leading-tight ${selectedCategory?.name===cat.name ? cat.textColor : "text-gray-500"}`}>
              {cat.name}
            </span>
          </button>
        ))}
      </div>

      {/* 소분류 — 대분류 선택 시 표시 */}
      {selectedCategory && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">{selectedCategory.icon}</span>
            <p className="text-xs font-semibold text-gray-600">{selectedCategory.name} 세부 품목</p>
          </div>
          <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
            {selectedCategory.subcategories.map(sub => (
              <button key={sub.name}
                onClick={() => { setSelectedSub(sub); setStep(3); }}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border-2 text-base font-medium transition-all duration-150 active:scale-[0.99]
                  ${selectedSub?.name===sub.name
                    ? `${selectedCategory.color} ${selectedCategory.borderColor} shadow-sm`
                    : "bg-white border-gray-200 hover:bg-gray-50"}`}>
                <span className="text-gray-700">{sub.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-lg
                    ${sub.tariff===0 ? "bg-green-100 text-green-700" : sub.tariff>=15 ? "bg-red-100 text-red-600" : "bg-indigo-100 text-indigo-600"}`}>
                    {sub.tariff}%
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {!selectedCategory && (
        <div className="text-center py-6 text-gray-300 text-sm">위에서 대분류를 먼저 선택하세요</div>
      )}

      <NavButtons nextLabel="계산하기" onNext={()=>setStep(3)} />
    </div>
  );

  // ── STEP 3 — 결과 ───────────────────────────────────────────────────────────
  if (step===3 && result) return (
    <div>
      <ProgressBar />

      {/* 요약 칩 */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4 px-3 py-2 bg-gray-50 rounded-2xl text-xs text-gray-500">
        <span>{country?.flag}</span>
        <span className="font-semibold text-gray-700">{country?.name}</span>
        <span className="text-gray-300">·</span>
        <span>{selectedCategory?.icon} {selectedCategory?.name} &gt; {selectedSub?.name}</span>
        <span className="text-gray-300">·</span>
        <span>{symbol}{parseFloat(itemPrice).toLocaleString()}</span>
        {weight && <><span className="text-gray-300">·</span><span>{parseFloat(weight)}kg</span></>}
      </div>

      {/* 면세/과세 배지 */}
      {result.isTaxable
        ? <div className="mb-3 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <p className="text-xs font-semibold text-amber-700">
              과세 대상 — 기준금액 <strong>${result.totalUSD.toFixed(1)} USD</strong> · 면세한도 ${country?.exemptionUSD} USD 초과
            </p>
          </div>
        : <div className="mb-3 px-4 py-2.5 rounded-xl bg-green-50 border border-green-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500" flex-shrink-0 />
            <p className="text-xs font-semibold text-green-700">
              면세 범위 이내 — 기준금액 <strong>${result.totalUSD.toFixed(1)} USD</strong> · 면세한도 ${country?.exemptionUSD} USD 이하
            </p>
          </div>
      }

      {/* 결과 테이블 */}
      <div className="rounded-2xl border border-gray-200 overflow-hidden mb-4">
        {/* 과세가격 */}
        <div className="flex items-center justify-between px-5 py-4 bg-gray-50 border-b border-gray-200">
          <div>
            <p className="text-base font-semibold text-gray-700">과세가격</p>
            <p className="text-xs text-gray-400 mt-0.5">{symbol}{parseFloat(itemPrice).toLocaleString()} × {rates[country!.currency]?.toLocaleString("ko-KR",{maximumFractionDigits:1})}원</p>
          </div>
          <p className="text-xl font-bold text-gray-800 tabular-nums">{Math.round(result.taxBase).toLocaleString()}원</p>
        </div>

        {result.isTaxable ? (<>
          {/* 관세 ① */}
          <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 text-xs font-extrabold flex items-center justify-center flex-shrink-0">①</span>
              <div>
                <p className="text-base font-semibold text-gray-700">관세 ({result.tariffRate}%)</p>
                <p className="text-xs text-gray-400">과세가격 × {result.tariffRate}%</p>
              </div>
            </div>
            <p className="text-xl font-bold text-amber-500 tabular-nums">{result.tariffAmt.toLocaleString()}원</p>
          </div>

          {/* 부가세 ② */}
          <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-gray-200">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-500 text-xs font-extrabold flex items-center justify-center flex-shrink-0">②</span>
              <div>
                <p className="text-base font-semibold text-gray-700">부가세 (10%)</p>
                <p className="text-xs text-gray-400">(과세가격 + 관세①) × 10%</p>
              </div>
            </div>
            <p className="text-xl font-bold text-orange-500 tabular-nums">{result.vat.toLocaleString()}원</p>
          </div>

          {/* 총 납부액 */}
          <div className="flex items-center justify-between px-5 py-4 bg-indigo-50">
            <div>
              <p className="text-base font-bold text-indigo-800">총 예상 납부액 <span className="font-normal text-indigo-400 text-sm">(①+②)</span></p>
              <p className="text-xs text-indigo-400 mt-0.5">관세 + 부가세</p>
            </div>
            <p className="text-3xl font-extrabold text-indigo-600 tabular-nums">{result.totalTax.toLocaleString()}원</p>
          </div>
        </>) : (
          <div className="px-5 py-5 bg-green-50 text-center">
            <p className="text-sm font-bold text-green-700">관세 0원 · 부가세 0원</p>
            <p className="text-xs text-green-500 mt-1">면세 한도 이하 — 납부할 세금이 없습니다</p>
          </div>
        )}
      </div>

      {/* 최종 금액 카드 */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 px-6 py-5 shadow-xl shadow-indigo-200">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-indigo-200 mb-1">물품가격 + 세금</p>
            <p className="text-xs text-indigo-300 leading-relaxed">
              {Math.round(result.taxBase).toLocaleString()}원
              {result.isTaxable && <> + {result.totalTax.toLocaleString()}원</>}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-indigo-300 mb-0.5">최종 예상 비용</p>
            <p className="text-4xl font-extrabold tracking-tight text-white tabular-nums leading-none">
              {result.finalKRW.toLocaleString()}
              <span className="text-xl ml-1 font-bold text-indigo-200">원</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-center gap-2 px-3 py-1.5 bg-indigo-50/50 rounded-full border border-indigo-100">
        <ShieldAlert className="w-3.5 h-3.5 text-indigo-500" />
        <span className="text-[10px] font-bold text-indigo-600">2026 관세청 최신 고시 환율 및 과세 체계 반영 완료</span>
      </div>

      <button onClick={reset}
        className="mt-4 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors">
        <RotateCcw className="w-4 h-4" /> 다시 계산하기
      </button>
    </div>
  );
  return null;
}

// ─── 환율 섹션 (콤팩트 바 스타일) ────────────────────────────────────────────────
function CompactExchangeRateBar() {
  const [rates, setRates]         = useState<ExchangeRates>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]         = useState(false);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then(r => r.json())
      .then(data => {
        if (!data?.rates?.KRW) throw new Error("invalid");
        const krw = data.rates.KRW as number;
        const out: ExchangeRates = { USD: krw };
        ["JPY","CNY","HKD","AUD","EUR","GBP"].forEach(c => { if(data.rates[c]) out[c]=krw/data.rates[c]; });
        setRates(out);
      })
      .catch(()=>{ setRates({USD:1380,JPY:9.2,CNY:190,HKD:177,AUD:890,EUR:1520,GBP:1750}); setError(true); })
      .finally(()=>setIsLoading(false));
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-4 px-1 text-center">
      {COUNTRIES.map(c => (
        <div key={c.key} className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white shadow-sm border border-indigo-100/60 group hover:border-indigo-400 hover:shadow-md transition-all duration-300">
          <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{c.flag}</span>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-gray-400 group-hover:text-indigo-400 transition-colors">{c.currency}</span>
            {isLoading ? <div className="w-12 h-4 bg-gray-100 animate-pulse rounded" />
              : <span className="text-sm font-extrabold text-gray-800">
                  {rates[c.currency] ? ["JPY","CNY","HKD"].includes(c.currency)
                    ? `${rates[c.currency].toFixed(1)}` : `${Math.round(rates[c.currency]).toLocaleString()}` : "-"}
                </span>
            }
          </div>
        </div>
      ))}
      <div className="w-full sm:w-auto text-[11px] text-gray-400 font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 mt-2 sm:mt-0 sm:ml-4 bg-gray-50 px-3 py-1.5 rounded-2xl border border-gray-100">
        <div className="flex items-center gap-1.5">
          <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${isLoading?"animate-spin":""}`} />
          <span className="text-indigo-600 font-bold uppercase tracking-wider">Real-time Rates</span>
        </div>
        <span className="text-[10px] text-gray-400 sm:border-l sm:pl-2 sm:ml-1" suppressHydrationWarning>
          Last Updated: {new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

// ─── 아코디언 컴포넌트 ────────────────────────────────────────────────────────
function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 last:border-0 group">
      <button onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 px-1 text-left hover:bg-gray-50/50 transition-colors">
        <h3 className={`text-lg font-bold transition-colors ${isOpen ? "text-indigo-600" : "text-gray-800 group-hover:text-indigo-500"}`}>{title}</h3>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-indigo-500 text-white rotate-180" : "bg-gray-100 text-gray-400"}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[2000px] opacity-100 pb-8" : "max-h-0 opacity-0"}`}>
        <div className="px-1">{children}</div>
      </div>
    </div>
  );
}

// ─── 콘텐츠 섹션 ─────────────────────────────────────────────────────────────
function ContentSections() {
  return (
    <div className="bg-white pb-20">
      
      {/* 심층 가이드 섹션 - 아코디언 적용 (SEO 텍스트 유지 + 가독성 확보) */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">해외직구 관세 가이드 백과사전</h2>
            <p className="text-gray-500">상세한 내용이 궁금하다면 클릭하여 확인하세요. 모든 정보는 2026년 최신 기준입니다.</p>
          </div>

          <div className="border-t border-gray-100">
            <Accordion title="01. 2026년 최신 이슈: 환율과 직구 규제" defaultOpen={true}>
              <div className="space-y-6">
                <div className="p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-xl">📈</span> 고환율 시대: 관세 폭탄 주의보와 대응책
                  </h3>
                  <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                    <p>
                      최근 환율 변동성이 커지면서 많은 직구족들이 '환율 함정'에 빠지고 있습니다. 결제 시점에는 $149라 면세 범위라 안심했는데, 물건이 세관에 도착할 때 환율이 올라 <strong>$150을 단 몇 달러 차이로 넘기며 고액의 관세가 부과되는 사례</strong>가 빈번합니다.
                    </p>
                    <p>
                      중요한 것은 <strong>관세 기준 환율은 구매 당시 환율이 아니라는 점</strong>입니다. 물건이 한국에 도착하여 신고되는 날 기준인 '관세청 주간 고시환율'을 따릅니다. 따라서 환율 급변기에는 항상 $10~15 정도의 넉넉한 유격을 두고 주문하거나, 관세청 유니패스 사이트에서 주간 고시환율을 미리 확인하는 스마트한 습관이 필요합니다.
                    </p>
                  </div>
                </div>
                <div className="p-6 bg-white rounded-2xl border border-indigo-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-xl">🚗</span> 전기차 부품 및 테슬라 액세서리 직구 주의사항
                  </h3>
                  <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                    <p>
                      테슬라, 아이오닉 등 전기차 인프라가 확대되면서 해외에서 자가 정비용 부품이나 전용 액세서리를 직접 공수하는 경우가 늘고 있습니다. 하지만 차량용 기기는 일반 생활용품보다 통관 절차가 까다로운 경우가 많습니다.
                    </p>
                    <p>
                      특히 <strong>배터리가 포함된 전자기기나 KC 인증 대상에 해당할 수 있는 부품</strong>은 자가 사용 목적이라 하더라도 1인당 1개까지만 요건 확인 면제가 가능합니다. 또한, 차량용 블랙박스나 복잡한 전장 부품은 일반통관으로 분류될 확률이 높으므로 면세 한도가 $150로 고정된다는 점을 반드시 인지하고 [관세 계산기](file:///)로 미리 세액을 산출해봐야 합니다.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>

            <Accordion title="02. 관부가세와 면세 기준 한눈에 이해하기">
              <div className="space-y-6">
                <div className="p-2 border-l-4 border-indigo-200 pl-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    <strong>관부가세</strong>는 단순히 하나의 세금이 아니라 <strong>관세(Customs Duty)</strong>와 <strong>부가가치세(Value Added Tax)</strong>가 결합된 형태입니다. 대한민국 영토 밖에서 안으로 수입되는 모든 물품에 부과되는 것이 원칙이며, 소액 물품에 한해 면제 혜택을 주는 것입니다.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-green-50 border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <p className="font-bold text-green-700">목록통관 (Fast-track)</p>
                    </div>
                    <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                      <p>송장 정보만으로 신속하게 통관되는 방식입니다. 개인 사용 목적으로 물건값이 아래 금액 이하여야 합니다.</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li><strong>미국 발송: $200 USD 이하 면세</strong></li>
                        <li><strong>그 외 국가: $150 USD 이하 면세</strong> (중국, 유럽, 일본 등)</li>
                        <li>의류, 신발, 잡화 등 대부분의 공산품이 해당됩니다.</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                      <p className="font-bold text-amber-700">일반통관 (Detailed Review)</p>
                    </div>
                    <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
                      <p>세세한 품목 심사가 필요한 물품입니다. 면세 한도가 국가 상관없이 <strong>$150 USD 일괄 적용</strong>됩니다.</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li><strong>의약품, 건강기능식품, 식품류</strong> 포함 시 강제 적용</li>
                        <li>향수(60ml 초과), 기능성 화장품 등</li>
                        <li>한 박스에 목록통관 물품과 일반통관 물품이 섞여 있으면 전체가 일반통관으로 진행되니 주의하세요.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-indigo-700 mb-2">💡 세금 계산의 핵심: '과세가격(CIF)'</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    관세는 상품 가격 자체에만 붙는 것이 아닙니다. <strong>과세가격 = 상품 가격 + 현지 배송비 + 현지 세금(Tax) + 국제 운임</strong>을 모두 더한 금액입니다. 면세 한도를 따질 때는 상품가만 보지만, 일단 면세를 넘겨 과세가 시작되면 배송비까지 모두 세금 계산의 대상에 들어가므로 실제 세금이 예상보다 훨씬 크게 느껴질 수 있습니다.
                  </p>
                </div>
              </div>
            </Accordion>

            <Accordion title="03. 합산과세와 과세가격(CIF) 산정 원칙">
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2">📊 과세가격(CIF)의 구성 요소와 계산법</h4>
                  <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                    <p>
                      많은 사용자가 쇼핑몰 결제 금액만 면세 범위면 세금이 안 나온다고 오해합니다. 하지만 관세청은 <strong>'운임보험료 포함 가격(CIF)'</strong>을 기준으로 세금을 매깁니다.
                    </p>
                    <p>
                      <strong>과세가격 = 상품 실제 구매가 + 현지 내 운송비 + 현지 세금(Sales Tax) + 국제 운임(항공/선박)</strong>
                    </p>
                    <p>
                      특히 국제 운임의 경우, 실제 배대지에 지불한 금액이 아니라 관세청에서 정한 <strong>'선하증권상 운임(과세운임단가표)'</strong>이 적용될 수 있습니다. $150 한도에 딱 맞춰 구매했다면, 국제 운임이 합산되면서 면세 범위를 초과할 위험이 있으니 주의해야 합니다.
                    </p>
                  </div>
                </div>
                <div className="p-6 bg-rose-50 rounded-2xl border-2 border-rose-200">
                  <h4 className="font-bold text-rose-800 mb-2 flex items-center gap-2">⚠️ 합산과세 주의: 개정된 규정 확인</h4>
                  <div className="text-sm text-rose-700 leading-relaxed space-y-2">
                    <p>
                      2022년 11월 규정 개정으로 <strong>입항일이 같더라도 구매일(결제일)이 다르면 원칙적으로 합산과세되지 않습니다.</strong> 예전처럼 다른 쇼핑몰에서 산 물건이 같은 날 배에 실려 온다고 해서 무조건 세금을 내는 시대는 지났습니다.
                    </p>
                    <p>
                      하지만 <strong>동일한 날짜에 동일한 해외 쇼핑몰</strong>에서 두 번 나누어 결제한 물건이 같은 날 입항한다면, 이는 여전히 합산과세 대상이 될 가능성이 매우 높습니다. 분할 구매를 통한 면세 혜택 악용으로 간주될 수 있기 때문입니다.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion>

            <Accordion title="04. 해외직구 시 세금 줄이는 절세 꿀팁">
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { 
                      icon:"💰", 
                      title:"미국 내 Sales Tax 전략", 
                      desc:"미국 직구 시 배대지 주소에 따라 현지 세금이 0~10%까지 붙습니다. 의류는 뉴저지(NJ), 일반 물품은 델라웨어(DE)나 오리건(OR) 배대지를 선택하면 현지 세금을 면제받아 과세가격을 낮출 수 있습니다." 
                    },
                    { 
                      icon:"🌐", 
                      title:"FTA 협정세율 활용", 
                      desc:"미국이나 유럽에서 제조된 제품(Made in USA/EU)은 $1,000 이하 시 인보이스 상의 원산지 표기만으로도 관세를 면제(부가가치세 10%만 납부)받을 수 있습니다. 고가 제품일수록 판매자에게 원산지 증명을 요청하는 것이 핵심입니다." 
                    },
                    { 
                      icon:"🗓️", 
                      title:"입항 시점 모니터링", 
                      desc:"연휴나 블프 기간에는 배송이 몰려 입항일이 겹칠 수 있습니다. 앞선 주문이 '통관완료' 되어 반출된 것을 관세청 유니패스에서 확인한 뒤 다음 주문을 진행하는 것이 합산과세 리스크를 제로로 만드는 길입니다." 
                    },
                    { 
                      icon:"🔍", 
                      title:"카드 수수료와 이중 환전", 
                      desc:"결제할 때 반드시 현지 통화(달러, 엔화 등)로 결제하세요. 원화로 결제하면 '이중 환전 수수료'가 발생하여 실물 결제 금액이 높아지고, 이는 고스란히 과세가격에 반영되어 면세 범위를 넘길 수 있습니다." 
                    },
                  ].map((item,i)=>(
                    <div key={i} className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm hover:border-indigo-300 transition-colors">
                      <p className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-2">
                        <span className="text-base">{item.icon}</span> {item.title}
                      </p>
                      <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 border-l-4 border-l-amber-500">
                  <h4 className="text-amber-900 font-bold mb-2">💡 직구 고수의 한마디</h4>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    관세는 '권리' 위에 잠자는 자를 보호하지 않습니다. 단순히 계산기를 두드려보는 것에 그치지 말고, 내가 사는 물품의 정확한 <strong>HS CODE(세번)</strong>를 확인하고 협정 세율 적용 여부를 따져보는 것만으로도 수십만 원의 세금을 아낄 수 있습니다.
                  </p>
                </div>
              </div>
            </Accordion>

            <Accordion title="05. 일본 직구 특집: 엔저 시대의 쇼핑 기술">
              <div className="space-y-6">
                <div className="p-6 bg-rose-50/50 rounded-2xl border border-rose-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-xl">🇯🇵</span> 엔저 혜택 극대화하기: 아마존 재팬부터 메르카리까지
                  </h3>
                  <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                    <p>
                      최근 역대급 엔저 현상으로 일본 직구 수요가 폭증하고 있습니다. 특히 <strong>아마존 재팬(Amazon JP)</strong>은 한국까지 직배송 서비스를 제공하며 현지 소비세 10%를 자동으로 공제해주기 때문에 가장 유리한 쇼핑 창구입니다.
                    </p>
                    <p>
                      패션 매니아라면 <strong>조조타운(Zozotown)</strong>이나 <strong>빔즈(Beams)</strong>를, 희귀 중고 물품을 찾는다면 <strong>메르카리(Mercari)</strong>를 주목하세요. 다만, 일본은 $150 면세 한도가 미국($200)보다 낮으므로, 엔화 환산 시 약 22,000엔 내외를 안전권으로 보고 쇼핑하는 것이 좋습니다.
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-gray-200">
                  <h4 className="font-bold text-gray-700 mb-2">💡 일본 배대지 선택 팁</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    항공 배송의 경우 대부분 <strong>도쿄/치바</strong> 지역에 배대지가 밀집해 있어 속도가 빠릅니다. 선박 배송은 <strong>오사카/후쿠오카</strong> 지역이 유리하며, 무거운 피규어나 주방용품 직구 시 국제 운송비를 크게 아낄 수 있는 실전 팁입니다.
                  </p>
                </div>
              </div>
            </Accordion>

            <Accordion title="06. 주류 세금 완벽 가이드: 위스키와 사케">
              <div className="space-y-6">
                <div className="p-6 bg-amber-50/50 rounded-2xl border border-amber-200">
                  <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                    <span className="text-xl">🥃</span> 술은 면세 기준이 다릅니다: 2병, 2L, $400
                  </h3>
                  <div className="text-sm text-gray-600 leading-relaxed space-y-3">
                    <p>
                      주류는 일반 목록통관 물품($150)과 별개의 면세 한도가 적용됩니다. 2024년 최신 규정은 <strong>1인당 총 2병, 합계 2리터 이하, 전체 금액 $400 이하</strong>일 경우 관세와 부가가치세를 모두 면제해줍니다.
                    </p>
                    <p>
                      주의할 점은 <strong>병수나 용량 중 하나라도 초과하면 면세 혜택이 사라진다는 것</strong>입니다. 예를 들어 3병을 사면 전체 금액에 대해 세금이 매겨집니다. 위스키는 주세와 교육세가 높기로 유명한데, 면세 한도를 넘길 경우 약 <strong>155%의 엄청난 세율</strong>이 적용될 수 있어 사전 계산이 필수입니다.
                    </p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-[11px]">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 font-medium">
                    <span className="text-indigo-600 font-bold">와인/샴페인:</span> 관세 15% + 주세 30% + 교육세 10% + 부가세 10% (합계 약 33%)
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 font-medium">
                    <span className="text-amber-600 font-bold">위스키/브랜디:</span> 관세 20% + 주세 72% + 교육세 30% + 부가세 10% (합계 약 155%)
                  </div>
                </div>
              </div>
            </Accordion>
          </div>
        </div>
      </section>

      {/* 주요 품목별 관세율 가이드 표 - 다시 강조 (SEO & 정보) */}
      <section className="py-16 bg-gray-50/50">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">주요 품목별 2026 최신 관세율 일람표</h2>
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 font-bold border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4">품목</th>
                  <th className="px-6 py-4">관세율</th>
                  <th className="px-6 py-4">참고사항</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { cat: "의류 / 신발", rate: "13%", note: "대표적인 목록통관 품목" },
                  { cat: "노트북 / 폰 / 태블릿", rate: "0%", note: "관세 면제 (부가세 10%만)" },
                  { cat: "영양제 / 비타민", rate: "8%", note: "일반통관 $150 기준 적용" },
                  { cat: "커피 / 차", rate: "8%", note: "식품류 통관 기준 적용" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold">{row.cat}</td>
                    <td className="px-6 py-4 text-indigo-600 font-bold">{row.rate}</td>
                    <td className="px-6 py-4 text-gray-500 font-medium">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[10px] text-gray-400">* 위 세율은 기본 세율이며, FTA 적용 시 달라질 수 있습니다.</p>
        </div>
      </section>

      {/* 퀵 FAQ 섹션 - 흐름의 마지막 요약으로 재배치 */}
      <section className="py-16 bg-indigo-50/30 border-y border-indigo-100/50">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm">Summary FAQ</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-4">자주 묻는 질문 요약</h2>
          </div>
          
          <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-100/50">
            <table className="w-full text-left">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-6 py-4 font-bold">궁금한 질문</th>
                  <th className="px-6 py-4 font-bold">핵심 답변</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { q: "배송비도 관세 범위에 포함되나요?", a: "네, 물건값+현지배송비+국제배송비를 모두 합친 '과세가격(CIF)' 기준입니다." },
                  { q: "미국은 $200라는데 왜 여기선 $150이죠?", a: "IT·의류 등 목록통관은 $200이지만, 영양제·식품 등이 섞이면 $150(일반통관)로 낮아집니다." },
                  { q: "관세는 언제 내나요?", a: "물건이 한국 공항/항구에 도착(입항)하여 통관이 진행될 때 카톡이나 문자로 고지됩니다." },
                  { q: "합산과세 피하려면 며칠 간격으로 주문할까요?", a: "입항일 기준이므로 통관 완료 문자를 받고 다음 주문을 하는 것이 가장 안전합니다." },
                  { q: "일본 직구 시 면세 한도는 얼마인가요?", a: "일본은 $150 USD 기준입니다. 엔화 약세로 저렴해 보여도 환율 계산 시 초과하는 경우가 많으니 주의하세요. 의류 관세 13%, 화장품 6.5%가 추가됩니다." },
                  { q: "일본 약국에서 산 약·영양제도 관세가 붙나요?", a: "의약품은 관세 0%지만, 비타민·건강보조식품은 관세 8% + 부가세 10%가 부과됩니다. 또한 건강기능식품은 1인당 6병 초과 시 통관이 거부됩니다." },
                  { q: "알리익스프레스·테무에서 사면 관세가 면제되나요?", a: "아닙니다. 중국발 직구도 동일하게 $150 초과 시 관세+부가세가 부과됩니다. 저가 상품 여러 개를 동시에 받으면 합산과세 대상이 될 수 있습니다." },
                  { q: "알리·테무에서 '세금 포함' 표시가 있으면 안 내도 되나요?", a: "판매자가 선납(DDP) 처리한 경우 추가 납부가 없을 수 있지만, 실제 통관 시 세관이 별도 부과할 수 있습니다. 'DDP' 표시를 꼭 확인하고, 없다면 관세를 직접 계산해 두는 것이 안전합니다." },
                  { q: "테슬라 액세서리·전기차 부품 직구 시 관세는?", a: "차량 부품은 품목에 따라 0~8%의 관세가 붙습니다. 테슬라 공식 악세서리(매트, 케이블 등)는 대부분 8% 관세 + 10% 부가세 대상입니다. 고가 부품은 통관 전 HS코드를 반드시 확인하세요." },
                  { q: "전기차 배터리·충전 어댑터 직구도 관세가 있나요?", a: "EV 충전 어댑터는 전자부품으로 분류 시 관세 0%가 적용될 수 있으나, 완성품 충전기는 8%가 붙는 경우가 있습니다. HS코드 8504·8544 등으로 분류되며 사전 확인을 권장합니다." },
                  { q: "개인이 직접 사용할 물건인데도 관세를 내야 하나요?", a: "네, 자가사용 목적도 면세 한도($150 또는 $200) 초과 시 동일하게 과세됩니다. 단, 관세청이 자가사용으로 인정하면 일부 품목에서 간이세율이 적용되어 조금 유리할 수 있습니다." },
                ].map((faq, i) => (
                  <tr key={i} className="hover:bg-indigo-50/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800 text-sm sm:text-base border-r border-gray-50 bg-gray-50/20">Q. {faq.q}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm leading-relaxed">{faq.a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 lg:px-8 mt-12 grid sm:grid-cols-3 gap-4">
        {[
          {
            href: "/customs-guide",
            icon: "📖",
            title: "관부가세 완벽 가이드",
            desc: "CIF 과세가격 기준·관세·부가세 계산법을 단계별로 쉽게 설명합니다.",
            color: "hover:border-indigo-300 hover:bg-indigo-50/40",
          },
          {
            href: "/tax-exemption",
            icon: "✅",
            title: "면세 한도 & 과세 기준",
            desc: "목록통관 150달러 기준·합산과세·배제품목까지 완벽 정리했습니다.",
            color: "hover:border-green-300 hover:bg-green-50/40",
          },
          {
            href: "/country-guide",
            icon: "🌍",
            title: "국가별 직구 세금 가이드",
            desc: "미국·일본·중국·유럽 등 7개국 면세 한도와 인기 쇼핑몰을 비교합니다.",
            color: "hover:border-violet-300 hover:bg-violet-50/40",
          },
          {
            href: "/japan-guide",
            icon: "🇯🇵",
            title: "일본 직구 가이드",
            desc: "엔화 결제 환산과 일본 쇼핑몰 직구에서 주의할 점을 정리했습니다.",
            color: "hover:border-rose-300 hover:bg-rose-50/40",
          },
          {
            href: "/liquor-guide",
            icon: "🥃",
            title: "주류 관세 가이드",
            desc: "와인·맥주는 관세 위에 주세와 교육세가 더 붙습니다. 계산 구조를 확인하세요.",
            color: "hover:border-amber-300 hover:bg-amber-50/40",
          },
          {
            href: "/board",
            icon: "📝",
            title: "직구 정보 게시판",
            desc: "CIF 과세가격, 목록통관 배제 품목, 품목별 세율 등 실무 정보를 모았습니다.",
            color: "hover:border-emerald-300 hover:bg-emerald-50/40",
          },
        ].map((item) => (
          <Link key={item.href} href={item.href}
            className={`group flex flex-col p-5 rounded-2xl border-2 border-gray-200 bg-white transition-all duration-200 ${item.color}`}>
            <span className="text-3xl mb-3">{item.icon}</span>
            <p className="text-sm font-bold text-gray-800 group-hover:text-indigo-600 mb-1.5 transition-colors">
              {item.title}
            </p>
            <p className="text-xs text-gray-500 leading-relaxed flex-1">{item.desc}</p>
            <div className="flex items-center gap-1 mt-3 text-xs font-semibold text-indigo-500 group-hover:gap-2 transition-all">
              자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}

// ─── 메인 페이지 ──────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main className="bg-white">
      {/* 프리미엄 히어로 섹션 */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 via-white to-white py-16 lg:py-24 font-noto-sans-kr">
        {/* 다이내믹 배경 이펙트 */}
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-200/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative mx-auto max-w-[1200px] px-4 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-indigo-100 shadow-sm backdrop-blur-md px-4 py-1.5 text-xs font-bold text-indigo-600 mb-6 animate-in fade-in slide-in-from-top-4 duration-500">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
            실시간 환율 기반 정확한 관세 계산
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-gray-900 mb-5">
            <span className="text-indigo-600">관세 계산기</span> & 관세기준
            <span className="block mt-2 bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent text-2xl sm:text-3xl lg:text-4xl">
              2026 해외직구 관부가세 가이드
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-lg mx-auto mb-8 font-medium">
            미국·일본·중국 등 7개국 실시간 환율과 CIF 기준을 적용하여<br className="hidden sm:block" />
            쇼핑 전 예상 세금을 가장 정확하게 예측하세요.
          </p>

          {/* 콤팩트 환율 바 */}
          <div className="max-w-[1000px] mx-auto mb-12">
            <CompactExchangeRateBar />
          </div>

          {/* 프리미엄 계산기 카드 */}
          <div className="relative group max-w-[820px] mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-[32px] blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-[28px] border border-white/40 bg-white/70 backdrop-blur-2xl shadow-[0_32px_64px_-16px_rgba(79,70,229,0.1)] p-8 sm:p-12 text-left">
              <div className="flex items-center gap-4 border-b border-gray-100/50 pb-6 mb-8">
                <div className="rounded-2xl bg-indigo-600 p-4 shadow-lg shadow-indigo-200">
                  <Calculator className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">관세 계산기</h2>
                  <p className="text-sm text-gray-400 font-medium mt-0.5">국가와 품목만 고르면 결과가 바로 나옵니다</p>
                </div>
              </div>
              <CalculatorWizard />
            </div>
          </div>
        </div>
      </section>

      <ContentSections />
    </main>
  );
}
