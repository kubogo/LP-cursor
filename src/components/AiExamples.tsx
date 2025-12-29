"use client";

/**
 * AiExamples Component - Premium Design
 * 
 * 責務：
 * - AI活用の具体的な効果を可視化
 * - インパクトあるBefore/After表現
 * - ユーザーが「自分ごと」として感じられる具体例
 */

import { useEffect, useRef, useState } from "react";

// Before/After データ - より具体的に
const beforeAfter = {
  before: [
    { text: "問い合わせがバラバラで管理できない", icon: "😵" },
    { text: "毎回同じ説明を繰り返している", icon: "😮‍💨" },
    { text: "対応に時間が溶けていく", icon: "⏰" },
  ],
  after: [
    { text: "事前ヒアリングで整理済み", icon: "✨" },
    { text: "FAQ・提案がテンプレ化", icon: "📋" },
    { text: "対応時間が半分以下に", icon: "🚀" },
  ],
};

// 具体例リスト - より詳細に
const examples = [
  {
    title: "LP原稿をAIで作成",
    description: "構成・コピーのたたき台をAIで作り、最短でLP公開。修正も効率的に。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    stat: "作成時間 70%削減",
  },
  {
    title: "FAQを自動整理",
    description: "よくある質問をAIで整理して、問い合わせ前に自己解決できる導線を構築。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    stat: "問い合わせ 40%減",
  },
  {
    title: "フォーム回答を要約",
    description: "相談フォームの回答をAIで要約し、面談前に状況を把握。商談の質が向上。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    stat: "準備時間 60%削減",
  },
  {
    title: "業務フローを可視化",
    description: "業務フローをAIで可視化して、ムダな作業を発見・削減。",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    stat: "業務効率 50%改善",
  },
];

export default function AiExamples() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* 背景デコレーション */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/30 to-white" />
      <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-40" />

      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            AI活用の効果
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            AIを<span className="text-gradient">"ちゃんと実務で使う"</span>と、
            <br className="hidden sm:block" />
            こう変わります
          </h2>
        </div>

        {/* Before / After */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16 md:mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {/* Before */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gray-300 flex items-center justify-center text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Before</span>
                  <h3 className="text-xl font-bold text-gray-700">今のままだと...</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {beforeAfter.before.map((item, index) => (
                  <li key={index} className="flex items-center gap-4 p-4 bg-white/50 rounded-xl">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-gray-600 font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* After */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-200 uppercase tracking-wider">After</span>
                  <h3 className="text-xl font-bold">導入すると...</h3>
                </div>
              </div>
              <ul className="space-y-4">
                {beforeAfter.after.map((item, index) => (
                  <li key={index} className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 矢印 */}
        <div className="hidden lg:flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-16 h-16 rounded-full bg-white shadow-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        {/* 具体例 */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <h3 className="text-xl md:text-2xl font-bold text-center mb-8 text-gray-900">
            具体的には、こんなことができます
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
            {examples.map((example, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-lg shadow-gray-900/5 border border-gray-100 hover:border-blue-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  {/* アイコン */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
                    {example.icon}
                  </div>
                  
                  {/* コンテンツ */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-gray-900">{example.title}</h4>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                        {example.stat}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {example.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 注意書き */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>AI任せではなく、人が意図を設計して成果につなげます</span>
          </div>
        </div>
      </div>
    </section>
  );
}
