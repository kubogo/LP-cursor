"use client";

/**
 * Solution Component - Premium Design
 * 
 * 責務：
 * - 解決策の明確な提示
 * - 3Dエフェクトのカード
 * - ステップバイステップの価値訴求
 */

import { useEffect, useRef, useState } from "react";

// 解決策カード
const solutions = [
  {
    number: "01",
    title: "現状の整理",
    description: "今の集客導線・問い合わせ対応・作業フローを可視化。どこで「詰まっている」かを明確にします。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    gradient: "from-blue-500 to-cyan-500",
    shadowColor: "shadow-blue-500/20",
  },
  {
    number: "02",
    title: "優先順位の決定",
    description: "Web？LP？自動化？限られた時間とお金で、まず何からやるべきかを一緒に決めます。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: "from-violet-500 to-purple-500",
    shadowColor: "shadow-violet-500/20",
  },
  {
    number: "03",
    title: "次の一手の提示",
    description: "最短で成果につながる具体的な実行プランを提案。すぐに動けるアクションに落とし込みます。",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: "from-emerald-500 to-teal-500",
    shadowColor: "shadow-emerald-500/20",
  },
];

export default function Solution() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          solutions.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => [...prev, index]);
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-100/50 to-violet-100/50 rounded-full blur-3xl opacity-60" />
      
      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-4">
            60分の無料相談でできること
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            無料相談で、
            <br className="sm:hidden" />
            <span className="text-gradient">一緒に整理すること</span>
          </h2>
          <p className="text-gray-700 text-lg font-medium max-w-2xl mx-auto">
            「何をすればいいか分からない」状態から、
            <br className="hidden sm:block" />
            明確なアクションプランがある状態へ。
          </p>
        </div>

        {/* 3カラムカード */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                visibleItems.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              {/* カード背景のグロー効果 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              {/* カード本体 */}
              <div className={`relative bg-white rounded-3xl p-8 shadow-xl ${solution.shadowColor} border border-gray-100 group-hover:border-gray-200 transition-all duration-500 group-hover:-translate-y-2 h-full`}>
                {/* 番号バッジ */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-700 text-white flex items-center justify-center text-sm font-bold shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                  {solution.number}
                </div>

                {/* アイコン */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.gradient} text-white mb-6 shadow-lg ${solution.shadowColor} group-hover:scale-110 transition-transform duration-500`}>
                  {solution.icon}
                </div>

                {/* タイトル */}
                <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-4">
                  {solution.title}
                </h3>

                {/* 説明 */}
                <p className="text-gray-700 leading-relaxed font-medium">
                  {solution.description}
                </p>

                {/* 装飾ライン */}
                <div className={`absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r ${solution.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>
            </div>
          ))}
        </div>

        {/* 接続ライン（PC表示時） */}
        <div className="hidden md:flex items-center justify-center mt-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <div className="w-16 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full" />
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
