"use client";

/**
 * Header Component - Premium Design
 * 
 * 責務：
 * - グラスモーフィズムヘッダー
 * - 洗練されたロゴ
 * - プレミアムCTAボタン
 * - スムーズなスクロール効果
 */

import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-white/80 backdrop-blur-xl shadow-lg shadow-gray-900/5"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="container-lp">
        <div className="flex items-center justify-between">
          {/* ロゴ */}
          <a
            href="#"
            className="group flex items-center gap-2"
          >
            {/* ロゴマーク */}
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
            </div>
            {/* ロゴテキスト */}
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold text-gray-900 leading-tight">
                NextOne Lab
              </span>
              <span className="text-[10px] text-gray-500 tracking-wider uppercase hidden sm:block">
                AI × Web Solutions
              </span>
            </div>
          </a>

          {/* CTAボタン */}
          <button
            onClick={scrollToContact}
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm md:text-base font-bold rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
          >
            <span>無料相談を予約</span>
            <svg 
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
