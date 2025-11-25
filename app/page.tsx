import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Partners from "./components/Partners";
import Cards from "./components/Cards";
import Demo from "./components/Demo";
import FeatureCards from "./components/FeatureCards";
import Product from "./components/Product";
import Mobile from "./components/Mobile";
import Workflow from "./components/Workflow";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col font-sans dark:bg-black" style={{ backgroundColor: "#F2F2F2" }}>
      <Header />
      <Hero />
      <Features />
      <Partners />
      <Cards />
      <Demo />
      <FeatureCards />
      <Product />
      <Mobile />
      <Workflow />
      <Footer />
      {/* Fixed Gradient Overlay - Always at bottom */}
      <div 
        className="fixed bottom-0 left-0 right-0 h-[300px] pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to top, rgba(215, 255, 160, 0.4) 0%, rgba(232, 240, 221, 0.15) 40%, transparent 100%)'
        }}
      />
    </div>
  );
}
