"use client";

/**
 * FAQ Component - Premium Design
 * 
 * 責務：
 * - モダンなアコーディオンUI
 * - 不安解消のための丁寧な回答
 * - アニメーション付きの開閉
 */

import { useState, useRef, useEffect } from "react";

// FAQデータ - より詳しい回答に
const faqs = [
  {
    question: "本当に無料ですか？",
    answer: "はい、60分の相談は完全無料です。現状整理と優先順位決めが目的なので、まずはお気軽にお申し込みください。その後のサポートが必要な場合のみ、有料プランをご提案します。",
    icon: "💰",
  },
  {
    question: "売り込みされませんか？",
    answer: "売り込みは一切しません。相談の中で「サポートが必要」と感じた場合のみ、ご希望を確認した上でプランをご提案します。相談だけで終わっても全く問題ありません。",
    icon: "🙅",
  },
  {
    question: "ITが苦手でも大丈夫ですか？",
    answer: "もちろん大丈夫です。専門用語は使わず、分かりやすい言葉で説明します。「こんなこと聞いていいのかな」と思うような基本的な質問も大歓迎です。",
    icon: "🤔",
  },
  {
    question: "相談だけでもOKですか？",
    answer: "もちろんOKです。「話を聞いてもらいたい」「状況を整理したい」だけでも十分な相談理由です。何か明確な課題がなくても、モヤモヤを言語化するだけで次のアクションが見えてきます。",
    icon: "💬",
  },
  {
    question: "どんな準備が必要ですか？",
    answer: "特別な準備は不要です。フォームに入力いただいた内容を元に相談を進めます。もし可能であれば、現在のWebサイトやSNSのURLを共有いただけると、より具体的なアドバイスができます。",
    icon: "📋",
  },
];

// アコーディオンアイテムコンポーネント
function FAQItem({
  question,
  answer,
  icon,
  isOpen,
  onClick,
  index,
}: {
  question: string;
  answer: string;
  icon: string;
  isOpen: boolean;
  onClick: () => void;
  index: number;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, []);

  return (
    <div 
      className={`group bg-white rounded-2xl shadow-lg shadow-gray-900/5 border transition-all duration-300 ${
        isOpen ? "border-blue-200 shadow-xl" : "border-gray-100 hover:border-gray-200"
      }`}
    >
      {/* 質問（クリック可能） */}
      <button
        onClick={onClick}
        className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
        aria-expanded={isOpen}
      >
        {/* アイコン */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
          isOpen 
            ? "bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25" 
            : "bg-gray-100"
        }`}>
          {isOpen ? (
            <span className="text-white text-lg">✓</span>
          ) : (
            <span>{icon}</span>
          )}
        </div>

        {/* 質問テキスト */}
        <span className={`flex-1 text-base md:text-lg font-semibold transition-colors duration-300 ${
          isOpen ? "text-blue-600" : "text-gray-900"
        }`}>
          {question}
        </span>

        {/* 開閉アイコン */}
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-blue-100 rotate-180" : "bg-gray-100"
        }`}>
          <svg
            className={`w-5 h-5 transition-colors duration-300 ${
              isOpen ? "text-blue-600" : "text-gray-500"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>

      {/* 回答（開閉） */}
      <div
        className="overflow-hidden transition-all duration-500 ease-out"
        style={{ height: isOpen ? height : 0 }}
      >
        <div ref={contentRef} className="px-5 md:px-6 pb-6">
          <div className="pl-16 pr-4">
            <p className="text-gray-600 leading-relaxed">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);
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

  const handleClick = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* 背景デコレーション */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60" />
      
      <div className="container-lp relative">
        {/* 見出し */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
            </svg>
            不安を解消
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            よくある<span className="text-gradient">質問</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            ご不明な点があれば、お気軽にご相談ください。
          </p>
        </div>

        {/* FAQ リスト */}
        <div className={`max-w-3xl mx-auto space-y-4 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                icon={faq.icon}
                isOpen={openIndex === index}
                onClick={() => handleClick(index)}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* 追加のサポート */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">
            他にご質問があれば、相談フォームからお気軽にどうぞ
          </p>
          <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <span>下のフォームから申し込む</span>
          </div>
        </div>
      </div>
    </section>
  );
}
