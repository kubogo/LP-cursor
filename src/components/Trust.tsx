"use client";

/**
 * Trust Component - Premium Design
 * 
 * 責務：
 * - 信頼性を高めるビジュアル表現
 * - 強みの明確な訴求
 * - 対応可能領域の可視化
 */

import { useEffect, useRef, useState } from "react";

// 3つの強み
const strengths = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "専門用語なしで説明",
    description: "ITが苦手でも大丈夫。あなたの事業を整理して、分かりやすく言語化します。",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "目的から逆算して設計",
    description: "見た目だけのデザインではなく、成果につながる導線とLPを設計します。",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "自動化で運用負担を削減",
    description: "制作して終わりではなく、自動化まで含めて運用の手間を減らします。",
    gradient: "from-emerald-500 to-teal-500",
  },
];

// 対応可能領域タグ
const capabilities = [
  { name: "LP制作", icon: "📄" },
  { name: "Webサイト", icon: "🌐" },
  { name: "フォーム設計", icon: "📝" },
  { name: "業務自動化", icon: "⚙️" },
  { name: "データ分析", icon: "📊" },
  { name: "AI活用支援", icon: "🤖" },
];

// よくある相談テーマ
const consultationThemes = [
  { text: "SNSからの導線を整理したい", category: "集客" },
  { text: "LPを作りたいが何を書けばいいか分からない", category: "LP" },
  { text: "問い合わせ対応を効率化したい", category: "自動化" },
  { text: "AIを業務に活かしたい", category: "AI" },
  { text: "Webサイトをリニューアルしたい", category: "Web" },
];

export default function Trust() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-emerald-50 to-teal-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60" />

      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            選ばれる理由
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            提供できるのは
            <br className="sm:hidden" />
            <span className="text-gradient">「制作」</span>だけではありません
          </h2>
          <p className="text-gray-700 text-lg font-medium max-w-2xl mx-auto">
            ただ作るだけでなく、あなたのビジネスを理解した上で、
            <br className="hidden sm:block" />
            成果につながる仕組みを一緒に作ります。
          </p>
        </div>

        {/* 3つの強みカード */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {strengths.map((strength, index) => (
            <div
              key={index}
              className="group relative"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* グロー効果 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${strength.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
              
              {/* カード本体 */}
              <div className="relative bg-white rounded-3xl p-8 shadow-xl shadow-gray-900/5 border border-gray-100 group-hover:border-gray-200 transition-all duration-500 group-hover:-translate-y-2 h-full text-center">
                {/* アイコン */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${strength.gradient} text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  {strength.icon}
                </div>

                {/* タイトル */}
                <h3 className="text-xl font-black text-gray-900 mb-3">
                  {strength.title}
                </h3>

                {/* 説明 */}
                <p className="text-gray-700 leading-relaxed font-medium">
                  {strength.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 対応可能領域 */}
        <div className={`mb-16 md:mb-20 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <h3 className="text-xl md:text-2xl font-bold text-center mb-8 text-gray-900">
            対応可能領域
          </h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl mx-auto">
            {capabilities.map((capability, index) => (
              <div
                key={index}
                className="group flex items-center gap-2 px-5 py-3 bg-white rounded-2xl shadow-md shadow-gray-900/5 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-xl">{capability.icon}</span>
                <span className="text-gray-700 font-medium">{capability.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* よくある相談テーマ */}
        <div className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <h3 className="text-xl md:text-2xl font-bold text-center mb-8 text-gray-900">
            よくある相談テーマ
          </h3>
          <div className="max-w-2xl mx-auto space-y-3">
            {consultationThemes.map((theme, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                {/* カテゴリバッジ */}
                <span className="flex-shrink-0 px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-semibold rounded-full">
                  {theme.category}
                </span>
                
                {/* テキスト */}
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                  {theme.text}
                </span>

                {/* 矢印 */}
                <svg 
                  className="w-5 h-5 text-gray-300 group-hover:text-blue-500 ml-auto transition-colors" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
