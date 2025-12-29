import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Solution from "@/components/Solution";
import SocialProof from "@/components/SocialProof";
import AiExamples from "@/components/AiExamples";
import Steps from "@/components/Steps";
import Trust from "@/components/Trust";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import AIChatDemo from "@/components/AIChatDemo";

export default function Home() {
  return (
    <>
      <Header />
      
      <main className="min-h-screen">
        {/* Section 2: ファーストビュー */}
        <Hero />

        {/* Section 3: 共感（よくある悩み） */}
        <PainPoints />

        {/* Section 4: 解決策（提供価値） */}
        <Solution />

        {/* Section 5: 実績・信頼性（追加） */}
        <SocialProof />

        {/* Section 6: AI活用の具体例 */}
        <AiExamples />

        {/* Section 7: 相談の流れ */}
        <Steps />

        {/* Section 8: 信頼・強み */}
        <Trust />

        {/* Section 9: FAQ */}
        <FAQ />

        {/* Section 10: CTA（再提示） */}
        <CTASection />

        {/* Section 11: 申込フォーム */}
        <ContactForm />
      </main>

      {/* Section 12: フッター */}
      <Footer />

      {/* AIチャットボットデモ（右下固定） */}
      <AIChatDemo />
    </>
  );
}
