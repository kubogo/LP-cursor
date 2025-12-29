/**
 * Footer Component - Premium Design
 * 
 * 責務：
 * - プロフェッショナルなフッター
 * - ブランドの信頼性向上
 * - 必要な情報の整理
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 text-gray-400 overflow-hidden">
      {/* 背景装飾 */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-lp relative">
        {/* メインコンテンツ */}
        <div className="py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* ロゴ・ブランド */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                {/* ロゴマーク */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <span className="text-white font-bold text-lg">N</span>
                </div>
                <div>
                  <span className="text-white font-bold text-xl">NextOne Lab</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 max-w-xs">
                AIを活用して、Web集客と業務を同時にラクにする。
              </p>
            </div>

            {/* サービス情報 */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-400">24h以内に返信</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-400">無料相談60分</span>
              </div>
            </div>
          </div>
        </div>

        {/* 区切り線 */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

        {/* 下部 */}
        <div className="py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* ポートフォリオ用注意書き */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>本ページはポートフォリオ用の架空案件として制作したデモです</span>
            </div>

            {/* コピーライト */}
            <p className="text-xs text-gray-600">
              © {currentYear} NextOne Lab. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
