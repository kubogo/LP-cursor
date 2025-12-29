"use client";

/**
 * PainPoints Component - Premium Design
 * 
 * 責務：
 * - ユーザーの悩みへの深い共感
 * - 視覚的にインパクトのある表現
 * - 解決への期待感の醸成
 */

import { useEffect, useRef, useState } from "react";

// チェックリスト項目 - よりユーザー目線で具体的に
const painPoints = [
  {
    text: "SNSは頑張っているのに問い合わせが安定しない",
    detail: "フォロワーは増えるけど、仕事につながらない...",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    text: "価格やサービス説明を毎回同じようにしている",
    detail: "何度も同じ説明をして疲弊していませんか？",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    text: "見込み客の温度差が大きく、ミスマッチが多い",
    detail: "時間をかけて話したのに、成約しない...",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    text: "Webサイトがない（または古い）ので信頼が弱い",
    detail: "「この人、大丈夫かな？」と思われているかも",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    text: "LPを作りたいが、何を書けばいいか分からない",
    detail: "自分のサービスをうまく言葉にできない",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    text: "AIが気になるが、仕事にどう使うか分からない",
    detail: "流行りに乗り遅れている気がする...",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

export default function PainPoints() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          painPoints.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index]);
            }, index * 100);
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
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* 背景デコレーション */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-red-50 to-orange-50 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
      
      <div className="container-lp relative">
        <div className="max-w-3xl mx-auto">
          {/* 見出し */}
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-sm font-bold mb-4">
              こんな悩み、ありませんか？
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              一人で抱えていませんか？
              <br />
              <span className="text-red-500">その悩み</span>
            </h2>
          </div>

          {/* チェックリスト */}
          <div className="space-y-4 mb-12 md:mb-16">
            {painPoints.map((point, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl p-5 md:p-6 shadow-lg shadow-gray-900/5 border border-gray-100 hover:border-red-200 transition-all duration-500 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-8"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* チェックボックス */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-red-500/25 group-hover:scale-110 transition-transform duration-300">
                    {point.icon}
                  </div>
                  
                  {/* テキスト */}
                  <div className="flex-1 min-w-0">
                    <p className="text-base md:text-lg font-bold text-gray-900 mb-1">
                      {point.text}
                    </p>
                    <p className="text-sm text-gray-600 font-medium">
                      {point.detail}
                    </p>
                  </div>

                  {/* チェックマーク */}
                  <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-red-200 group-hover:border-red-500 group-hover:bg-red-500 transition-all duration-300 flex items-center justify-center">
                    <svg 
                      className="w-3.5 h-3.5 text-transparent group-hover:text-white transition-colors duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>

                {/* ホバー時の背景 */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
            ))}
          </div>

          {/* 補足メッセージ */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-xl opacity-20" />
            <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 md:p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="w-12 h-0.5 bg-white/30 rounded-full" />
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <div className="w-12 h-0.5 bg-white/30 rounded-full" />
              </div>
              <p className="text-lg md:text-xl font-bold text-white leading-relaxed">
                その悩み、
                <span className="text-yellow-300">「Webの導線」</span>
                と
                <span className="text-yellow-300">「業務の仕組み」</span>
                で
                <br className="hidden sm:block" />
                同時に解決できます
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
