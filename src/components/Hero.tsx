"use client";

/**
 * Hero Component - Premium Design
 * 
 * 責務：
 * - インパクトあるファーストビュー
 * - ダイナミックなアニメーション
 * - ソーシャルプルーフ
 * - ユーザー目線のベネフィット訴求
 */

import { useEffect, useState } from "react";

// ベネフィットリスト - 具体的な数字で訴求
const benefits = [
  { text: "問い合わせ対応コスト70%削減", icon: "📉" },
  { text: "CV率1.5倍の実績", icon: "📈" },
  { text: "24時間365日の自動対応", icon: "🤖" },
];

// 相談テーマカード - より魅力的に
const themeCards = [
  {
    title: "集客導線の整理",
    description: "SNSからの流れを最適化",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "LP改善",
    description: "成約率を上げる設計",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "問い合わせ自動化",
    description: "対応工数を大幅削減",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: "from-amber-500 to-orange-500",
  },
];

// ソーシャルプルーフの数字
const stats = [
  { number: "60", unit: "分", label: "相談時間" },
  { number: "0", unit: "円", label: "相談料" },
  { number: "24h", unit: "", label: "以内に返信" },
];

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* 背景デコレーション */}
      <div className="absolute inset-0 -z-10">
        {/* グラデーション背景 */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/30" />
        
        {/* 装飾的な円 */}
        <div className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 blur-3xl opacity-60 animate-pulse-soft" />
        <div className="absolute bottom-20 left-[5%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-violet-100 to-purple-100 blur-3xl opacity-40 animate-pulse-soft" style={{ animationDelay: "1s" }} />
        
        {/* グリッドパターン */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container-lp py-20 md:py-28 lg:py-32">
        <div className="max-w-4xl mx-auto">
          {/* メインコンテンツ */}
          <div className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* バッジ */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-blue-700">無料相談受付中</span>
            </div>

            {/* H1 見出し */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6 tracking-tight">
              <span className="inline-block">
                <span className="text-gradient">AI導入で</span>
              </span>
              <br />
              <span className="text-gray-900">
                問い合わせ対応コストを
                <br className="hidden sm:block" />
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">70%削減</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-200" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0,8 Q50,0 100,8 T200,8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                </span>
              </span>
            </h1>

            {/* サブ見出し */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-10 leading-relaxed max-w-2xl mx-auto font-medium">
              <span className="font-bold text-gray-900">24時間365日</span>、AIがあなたの代わりに自動セールス。
              <br className="hidden sm:block" />
              <span className="text-gray-900 font-bold">CV率1.5倍</span>を実現した仕組みを無料で相談できます。
            </p>

            {/* ベネフィット */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-2 px-4 py-2.5 bg-white rounded-full shadow-sm border border-gray-100 transition-all duration-500`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <span className="text-lg">{benefit.icon}</span>
                  <span className="text-sm sm:text-base font-medium text-gray-700">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* CTAボタン */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <button
                onClick={scrollToContact}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-xl rounded-2xl shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-[1.03] transition-all duration-300 relative overflow-hidden"
              >
                {/* ボタンのシマー効果 */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative">今すぐ無料相談を予約</span>
                <svg 
                  className="w-6 h-6 group-hover:translate-x-1 transition-transform relative" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
            {/* マイクロコピー */}
            <p className="text-center text-sm text-gray-500 mb-4">
              <span className="inline-flex items-center gap-1">
                <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">1分で完了</span>
              </span>
              <span className="mx-2">|</span>
              <span>営業電話一切なし</span>
            </p>

            {/* 補足テキスト */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 mb-16">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold text-gray-900">{stat.number}{stat.unit}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 相談テーマカード */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-center text-sm font-medium text-gray-500 mb-6 uppercase tracking-wider">
              相談で扱うテーマ
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
              {themeCards.map((card, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-6 shadow-lg shadow-gray-900/5 border border-gray-100 hover:shadow-xl hover:shadow-gray-900/10 hover:border-gray-200 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* アイコン */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {card.icon}
                  </div>
                  
                  {/* コンテンツ */}
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {card.description}
                  </p>

                  {/* ホバー時の装飾 */}
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* スクロールインジケーター */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-gray-400">Scroll</span>
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
