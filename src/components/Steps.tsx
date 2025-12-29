"use client";

/**
 * Steps Component - Premium Design
 * 
 * 責務：
 * - 相談の流れを分かりやすく可視化
 * - タイムライン形式で安心感を演出
 * - ユーザーの不安を解消
 */

import { useEffect, useRef, useState } from "react";

// ステップデータ
const steps = [
  {
    number: 1,
    title: "フォーム入力",
    description: "お名前・事業内容・相談したいことを入力。所要時間は約3分です。",
    time: "約3分",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    number: 2,
    title: "事前ヒアリング",
    description: "いただいた回答を元に、相談内容を事前に整理。効率的な面談準備を行います。",
    time: "私が担当",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    gradient: "from-violet-500 to-purple-500",
  },
  {
    number: 3,
    title: "オンライン相談",
    description: "Zoomで60分間、現状整理から次のアクションまで一緒に考えます。",
    time: "60分",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    number: 4,
    title: "必要なら提案",
    description: "ご希望があれば、具体的なサポートプランをご提案。もちろん相談だけでもOKです。",
    time: "希望者のみ",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    gradient: "from-amber-500 to-orange-500",
  },
];

export default function Steps() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          steps.forEach((_, index) => {
            setTimeout(() => {
              setVisibleSteps((prev) => [...prev, index]);
            }, index * 200);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* 背景デコレーション */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-50" />
      
      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            かんたん4ステップ
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            無料相談の<span className="text-gradient">流れ</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            お申し込みから相談まで、シンプルな4ステップ。
            <br className="hidden sm:block" />
            まずはお気軽にフォームからどうぞ。
          </p>
        </div>

        {/* ステップ - タイムライン形式 */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* タイムライン中央線 */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-violet-500 to-emerald-500 transform md:-translate-x-1/2" />

            {/* ステップカード */}
            <div className="space-y-8 md:space-y-12">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    visibleSteps.includes(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  <div className={`flex items-start gap-6 md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* 番号アイコン（モバイル左側、PC中央） */}
                    <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white shadow-xl`}>
                        {step.icon}
                      </div>
                    </div>

                    {/* コンテンツカード */}
                    <div className={`ml-24 md:ml-0 md:w-[calc(50%-4rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                      <div className="group bg-white rounded-2xl p-6 shadow-lg shadow-gray-900/5 border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:-translate-y-1">
                        {/* 時間バッジ */}
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${step.gradient} text-white text-xs font-semibold`}>
                            {step.time}
                          </span>
                          <span className="text-sm text-gray-400">Step {step.number}</span>
                        </div>

                        {/* タイトル */}
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                          {step.title}
                        </h3>

                        {/* 説明 */}
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 補足メッセージ */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-lg shadow-gray-900/5 border border-gray-100">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                💬
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                🎯
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">
                ✨
              </div>
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">売り込みなし・相談だけでもOK</p>
              <p className="text-xs text-gray-500">安心してお申し込みください</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
