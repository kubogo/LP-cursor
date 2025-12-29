"use client";

/**
 * SocialProof Component
 * 
 * 責務：
 * - 信頼性を高める実績・数値データ
 * - お客様の声（テスティモニアル）
 * - 導入事例（Before/After）
 */

import { useEffect, useRef, useState } from "react";

// 実績数値
const stats = [
  {
    number: "70",
    unit: "%",
    label: "問い合わせ対応コスト削減",
    description: "平均削減率",
  },
  {
    number: "1.5",
    unit: "倍",
    label: "CV率向上",
    description: "LP改善後の成果",
  },
  {
    number: "24",
    unit: "時間",
    label: "自動対応",
    description: "365日稼働",
  },
  {
    number: "98",
    unit: "%",
    label: "満足度",
    description: "相談後アンケート",
  },
];

// お客様の声
const testimonials = [
  {
    name: "田中 様",
    role: "コンサルタント",
    avatar: "T",
    avatarColor: "from-blue-500 to-cyan-500",
    content: "AIチャットボット導入後、夜間・休日の問い合わせにも対応できるようになり、成約率が大幅に向上しました。",
    result: "成約率150%アップ",
  },
  {
    name: "佐藤 様",
    role: "Web制作会社 代表",
    avatar: "S",
    avatarColor: "from-violet-500 to-purple-500",
    content: "LP改善の相談をしたところ、具体的な改善案をいただき、すぐに実行に移せました。売上にも直結しています。",
    result: "問い合わせ数2倍",
  },
  {
    name: "鈴木 様",
    role: "コーチング事業",
    avatar: "S",
    avatarColor: "from-emerald-500 to-teal-500",
    content: "自分では気づけなかった集客の課題を整理してもらえました。やるべきことが明確になったのが大きかったです。",
    result: "対応時間70%削減",
  },
];

// Before/After事例
const caseStudies = [
  {
    title: "問い合わせ対応の自動化",
    before: "1件の対応に平均30分、夜間・休日は翌営業日まで放置",
    after: "AIが即時対応、人の対応は必要な案件のみに集中",
    improvement: "対応時間 -70%",
  },
  {
    title: "LP経由のCV率改善",
    before: "CV率0.8%、離脱率が高くコンテンツが読まれない",
    after: "具体的な数値訴求とCTA改善でCV率1.2%に",
    improvement: "CV率 1.5倍",
  },
];

export default function SocialProof() {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          // カウントアップアニメーション
          stats.forEach((stat, index) => {
            const target = parseFloat(stat.number);
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounters((prev) => {
                const newCounters = [...prev];
                newCounters[index] = current;
                return newCounters;
              });
            }, duration / steps);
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
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-gradient-to-br from-orange-50 to-amber-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60" />

      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            実績・成果
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">数字で見る</span>導入効果
          </h2>
          <p className="text-gray-700 text-lg font-medium max-w-2xl mx-auto">
            実際に導入いただいたお客様の成果をご紹介します。
          </p>
        </div>

        {/* 実績数値 */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 shadow-xl shadow-gray-900/5 border border-gray-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300 hover:-translate-y-1 text-center"
            >
              <div className="mb-2">
                <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  {stat.number === "1.5" 
                    ? counters[index].toFixed(1)
                    : Math.round(counters[index])
                  }
                </span>
                <span className="text-2xl md:text-3xl font-bold text-gray-700">{stat.unit}</span>
              </div>
              <p className="text-gray-900 font-bold text-sm md:text-base mb-1">{stat.label}</p>
              <p className="text-gray-500 text-xs">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* お客様の声 */}
        <div className="mb-16 md:mb-20">
          <h3 className="text-xl md:text-2xl font-black text-center mb-8 text-gray-900">
            お客様の声
          </h3>
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-xl shadow-gray-900/5 border border-gray-100 hover:shadow-2xl hover:border-gray-200 transition-all duration-300"
              >
                {/* 引用符 */}
                <div className="absolute top-4 right-4 text-6xl text-gray-100 font-serif leading-none">"</div>
                
                {/* アバター */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>

                {/* コンテンツ */}
                <p className="text-gray-700 leading-relaxed mb-4 relative z-10">
                  {testimonial.content}
                </p>

                {/* 成果バッジ */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-orange-50 to-amber-50 rounded-full border border-orange-200">
                  <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-bold text-orange-600">{testimonial.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Before/After事例 */}
        <div className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <h3 className="text-xl md:text-2xl font-black text-center mb-8 text-gray-900">
            導入事例（Before/After）
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {caseStudies.map((caseStudy, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-900/5 border border-gray-100"
              >
                <h4 className="font-black text-gray-900 mb-4 text-lg">{caseStudy.title}</h4>
                
                {/* Before */}
                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-bold rounded">Before</span>
                  </div>
                  <p className="text-gray-600 text-sm pl-2 border-l-2 border-gray-200">{caseStudy.before}</p>
                </div>

                {/* 矢印 */}
                <div className="flex justify-center my-3">
                  <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* After */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs font-bold rounded">After</span>
                  </div>
                  <p className="text-gray-800 text-sm pl-2 border-l-2 border-orange-400 font-medium">{caseStudy.after}</p>
                </div>

                {/* 改善数値 */}
                <div className="flex items-center justify-end gap-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                  <span className="font-black text-emerald-600">{caseStudy.improvement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
