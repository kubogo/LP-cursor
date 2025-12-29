"use client";

/**
 * AIChatDemo Component
 * 
 * 責務：
 * - LP右下に固定表示されるAIチャットボットデモ
 * - 実際のサービスを体験させる
 * - リード獲得の入口として機能
 */

import { useState, useEffect, useRef } from "react";

// チャットメッセージの型
interface Message {
  id: number;
  type: "bot" | "user";
  text: string;
}

// 定型の選択肢
const quickReplies = [
  "サービスについて知りたい",
  "料金を教えて",
  "無料相談を予約したい",
  "導入事例を見たい",
];

// ボットの自動返答
const botResponses: { [key: string]: string } = {
  "サービスについて知りたい": "NextOne Labでは、AI導入による業務効率化とWeb集客の改善をサポートしています。\n\n主なサービス:\n✅ AIチャットボット導入\n✅ LP制作・改善\n✅ 問い合わせ対応の自動化\n\n詳しくは無料相談でお伝えできます！",
  "料金を教えて": "料金はお客様の課題や規模によって異なります。\n\n📌 無料相談（60分）で、\n・現状の課題ヒアリング\n・最適なプランのご提案\n・概算費用のお見積もり\n\nをさせていただいています。まずは気軽にご相談ください！",
  "無料相談を予約したい": "ありがとうございます！🎉\n\n無料相談のご予約は、このページの申込フォームから簡単にできます。\n\n📝 お名前とメールアドレスだけでOK\n⏱ 1分で完了します\n\n下にスクロールして、フォームからお申し込みください！",
  "導入事例を見たい": "導入事例をご紹介します！\n\n📈 事例1: コンサルタント様\n→ AIチャット導入で成約率150%アップ\n\n📈 事例2: Web制作会社様\n→ LP改善で問い合わせ数2倍に\n\n📈 事例3: コーチング事業様\n→ 対応時間70%削減\n\n詳しい事例は無料相談でお伝えできます！",
  default: "ご質問ありがとうございます！\n\nより詳しくお答えするために、無料相談をご利用ください。\n\n60分の相談で、あなたの課題に合わせた具体的なアドバイスをお伝えできます。\n\n↓ このページのフォームからお申し込みいただけます！",
};

export default function AIChatDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 初回訪問時の挨拶（5秒後）
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasGreeted && !isOpen) {
        setShowNotification(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [hasGreeted, isOpen]);

  // チャットを開いた時の初期メッセージ
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 1,
          type: "bot",
          text: "こんにちは！NextOne LabのAIアシスタントです 👋\n\nWeb集客やAI導入についてご質問はありますか？\n\n下のボタンから選ぶか、自由にメッセージを送ってください！",
        },
      ]);
      setHasGreeted(true);
      setShowNotification(false);
    }
  }, [isOpen, messages.length]);

  // メッセージ追加時に自動スクロール
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // メッセージ送信処理
  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    // ユーザーメッセージを追加
    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: text.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // ボットの返答（タイピング演出）
    setIsTyping(true);
    setTimeout(() => {
      const responseText = botResponses[text] || botResponses.default;
      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        text: responseText,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  // フォームへスクロール
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* チャットウィジェット本体 */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isOpen ? "scale-100" : "scale-0 pointer-events-none"}`}>
        <div className="w-[360px] max-w-[calc(100vw-48px)] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* ヘッダー */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <h3 className="font-bold text-white">AIアシスタント</h3>
                <p className="text-white/80 text-xs">オンライン・即時返答</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* メッセージエリア */}
          <div className="h-[320px] overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    message.type === "user"
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-br-md"
                      : "bg-white text-gray-800 shadow-md border border-gray-100 rounded-bl-md"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-md border border-gray-100">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* クイック返答ボタン */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(reply)}
                  className="px-3 py-1.5 bg-orange-50 hover:bg-orange-100 text-orange-600 text-xs font-medium rounded-full border border-orange-200 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* 入力エリア */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage(inputValue)}
                placeholder="メッセージを入力..."
                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
              <button
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim()}
                className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full flex items-center justify-center hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>

            {/* フォームへのリンク */}
            <button
              onClick={scrollToContact}
              className="w-full mt-3 py-2 text-center text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline"
            >
              📝 無料相談フォームへ移動
            </button>
          </div>
        </div>
      </div>

      {/* 開閉ボタン */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowNotification(false);
        }}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:scale-110 transition-all duration-300 flex items-center justify-center ${isOpen ? "scale-0" : "scale-100"}`}
      >
        <span className="text-3xl">💬</span>
        
        {/* 通知バッジ */}
        {showNotification && (
          <>
            <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full animate-ping" />
            <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full" />
          </>
        )}
      </button>

      {/* 通知吹き出し */}
      {showNotification && !isOpen && (
        <div className="fixed bottom-24 right-6 z-50 animate-slide-up">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 max-w-[260px]">
            <button
              onClick={() => setShowNotification(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <p className="text-sm text-gray-800 font-medium">
              👋 何かお困りですか？
              <br />
              <span className="text-gray-500 font-normal">AIがすぐにお答えします！</span>
            </p>
          </div>
          {/* 吹き出しの三角 */}
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45" />
        </div>
      )}
    </>
  );
}
