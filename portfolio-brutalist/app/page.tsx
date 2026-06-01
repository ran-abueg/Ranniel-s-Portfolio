import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { DisplayBand } from "@/components/DisplayBand";
import { About } from "@/components/About";
import { ProjectReel } from "@/components/ProjectReel";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Recognition } from "@/components/Recognition";
import { Certifications } from "@/components/Certifications";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SocialRail } from "@/components/SocialRail";
import { CornerWidget } from "@/components/CornerWidget";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ResumeModal } from "@/components/ResumeButton";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ResumeModal />
      <Header />
      <SocialRail />
      <CornerWidget />
      <main id="main">
        <Hero />
        <DisplayBand />
        <About />
        <ProjectReel />
        <FeaturedWork />
        <Recognition />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
