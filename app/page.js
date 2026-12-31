import {
  About,
  Contact,
  Faq,
  Footer,
  Markets,
} from "@/components/ClosingSections";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import {
  Problem,
  Process,
  ProofStrip,
  Services,
  Work,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ProofStrip />
        <Problem />
        <Services />
        <Work />
        <Process />
        <About />
        <Markets />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
