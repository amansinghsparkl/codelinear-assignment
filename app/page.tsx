import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Solutions from "./components/Solutions";
import DashboardShowcase from "./components/DashboardShowcase";
import CtaBanner from "./components/CtaBanner";
import Marquee from "./components/Marquee";
import DigitalBanking from "./components/DigitalBanking";
import BlogCards from "./components/BlogCards";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Solutions />
        <DashboardShowcase />
        <CtaBanner
          variant="dark"
          heading="Take the full advantage of going paper-less now."
          description="CB7 helps your Financial Institution to evolve from the obsolete systems, automating and serving various products."
          watermark="CB7"
        />
        <Marquee />
        <DigitalBanking />
        <CtaBanner
          variant="light"
          heading="Take the full advantage of going paper-less now."
          description="N7 bridges full capabilities mobile banking, Internet banking, and much more designed to transform your experience."
          watermark="N7"
        />
        <BlogCards />
      </main>
      <Footer />
    </>
  );
}
