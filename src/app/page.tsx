import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Solution from "@/components/Solution";
import AiExamples from "@/components/AiExamples";
import Steps from "@/components/Steps";
import Trust from "@/components/Trust";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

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

        {/* Section 5: AI活用の具体例 */}
        <AiExamples />

        {/* Section 6: 相談の流れ */}
        <Steps />

        {/* Section 7: 信頼・強み */}
        <Trust />

        {/* Section 8: FAQ */}
        <FAQ />

        {/* Section 9: CTA（再提示） */}
        <CTASection />

        {/* Section 10: 申込フォーム */}
        <ContactForm />
      </main>

      {/* Section 11: フッター */}
      <Footer />
    </>
  );
}
