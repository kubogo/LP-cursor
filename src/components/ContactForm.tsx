"use client";

/**
 * ContactForm Component - Premium Design
 * 
 * 責務：
 * - 高級感のある申込フォーム
 * - ユーザーフレンドリーな入力体験
 * - サンクス表示
 */

import { useState, FormEvent, useRef, useEffect } from "react";

// フォームデータの型定義
interface FormData {
  name: string;
  email: string;
  business: string;
  consultation: string;
  inquiryCount: string;
  referralSource: string;
}

// 初期値
const initialFormData: FormData = {
  name: "",
  email: "",
  business: "",
  consultation: "",
  inquiryCount: "",
  referralSource: "",
};

// 月の問い合わせ数の選択肢
const inquiryCountOptions = [
  { value: "", label: "選択してください" },
  { value: "0", label: "0件（これから始める）" },
  { value: "1-5", label: "1〜5件" },
  { value: "6-20", label: "6〜20件" },
  { value: "21+", label: "21件以上" },
];

// どこで知ったかの選択肢
const referralSourceOptions = [
  { value: "", label: "選択してください" },
  { value: "x", label: "X（Twitter）" },
  { value: "instagram", label: "Instagram" },
  { value: "referral", label: "紹介" },
  { value: "search", label: "検索" },
  { value: "other", label: "その他" },
];

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    console.log("Form submitted:", formData);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // サンクス表示
  if (isSubmitted) {
    return (
      <section id="contact" className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white" />
        
        <div className="container-lp relative">
          <div className="max-w-xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl shadow-gray-900/10 border border-gray-100">
              {/* 成功アニメーション */}
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full animate-ping opacity-20" />
                <div className="relative w-full h-full bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/30">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                送信ありがとうございます！
              </h2>
              <p className="text-gray-600 mb-2 leading-relaxed">
                お申し込みを受け付けました。
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                <span className="font-semibold text-blue-600">24時間以内</span>
                に日程調整のご連絡をいたします。
              </p>

              <div className="p-4 bg-blue-50 rounded-xl mb-8">
                <p className="text-sm text-blue-700">
                  📧 メールが届かない場合は、迷惑メールフォルダもご確認ください
                </p>
              </div>

              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300"
              >
                <span>トップへ戻る</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // フォーム表示
  return (
    <section ref={sectionRef} id="contact" className="section-padding relative overflow-hidden">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-white" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60" />

      <div className="container-lp relative">
        <div className={`max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          {/* 見出し */}
          <div className="text-center mb-10 md:mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              約3分で完了
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              無料相談の<span className="text-gradient">申込み</span>
            </h2>
            <p className="text-gray-600">
              以下のフォームに入力して、お申し込みください。
            </p>
          </div>

          {/* フォームカード */}
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl shadow-gray-900/10 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* お名前（必須） */}
              <div>
                <label
                  htmlFor="name"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                >
                  <span>お名前</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">必須</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300"
                  placeholder="山田 太郎"
                />
              </div>

              {/* メール（必須） */}
              <div>
                <label
                  htmlFor="email"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                >
                  <span>メールアドレス</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">必須</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300"
                  placeholder="example@email.com"
                />
              </div>

              {/* 事業内容（必須） */}
              <div>
                <label
                  htmlFor="business"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                >
                  <span>事業内容</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">必須</span>
                </label>
                <textarea
                  id="business"
                  name="business"
                  required
                  rows={3}
                  value={formData.business}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 resize-none"
                  placeholder="例：個人向けコンサルティング、Web制作、コーチングなど"
                />
              </div>

              {/* 相談したいこと（必須） */}
              <div>
                <label
                  htmlFor="consultation"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                >
                  <span>相談したいこと</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">必須</span>
                </label>
                <textarea
                  id="consultation"
                  name="consultation"
                  required
                  rows={4}
                  value={formData.consultation}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder-gray-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 resize-none"
                  placeholder="例：LPを作りたい、問い合わせ対応を効率化したい、AIを活用したいなど"
                />
              </div>

              {/* 2カラム */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 月の問い合わせ数（任意） */}
                <div>
                  <label
                    htmlFor="inquiryCount"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                  >
                    <span>月の問い合わせ数</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs font-medium rounded">任意</span>
                  </label>
                  <div className="relative">
                    <select
                      id="inquiryCount"
                      name="inquiryCount"
                      value={formData.inquiryCount}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      {inquiryCountOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* どこで知ったか（任意） */}
                <div>
                  <label
                    htmlFor="referralSource"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
                  >
                    <span>どこで知りましたか？</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs font-medium rounded">任意</span>
                  </label>
                  <div className="relative">
                    <select
                      id="referralSource"
                      name="referralSource"
                      value={formData.referralSource}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 appearance-none cursor-pointer"
                    >
                      {referralSourceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* 注意事項 */}
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div className="text-sm text-blue-700">
                    <p className="font-medium mb-1">お申し込み後の流れ</p>
                    <p>24時間以内にメールで日程調整のご連絡をいたします。ご都合の良い日時をお選びください。</p>
                  </div>
                </div>
              </div>

              {/* 送信ボタン */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>送信中...</span>
                    </>
                  ) : (
                    <>
                      <span>無料相談を申し込む</span>
                      <svg 
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* 補足 */}
          <div className="mt-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>SSL暗号化通信</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>個人情報保護</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
