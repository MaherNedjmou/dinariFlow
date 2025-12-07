import Hero from "../components/landing/Hero";
import About from "../components/landing/About";
import Features from "../components/landing/Features";
import Why from "../components/landing/Why";
import FAQ from "../components/landing/FAQ";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <section>
      <Hero />
      <About />
      <Features />
      <Why />
      <FAQ />
      <Footer />
    </section>
  );
}
