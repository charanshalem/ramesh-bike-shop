import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import {
  LoadingScreen, Navbar, Hero, About, ExperienceTimeline, Services,
  SpareParts, Brands, WhyUs, Milestones, Process, InteractiveBike,
  Estimator, WheelShowcase, Gallery, Testimonials, FAQ, Booking,
  Emergency, Contact, Footer, FloatingActions, ScrollProgress,
} from "@/components/site/Site";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    // anchor navigation via lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }
    };
    document.addEventListener("click", onClick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener("click", onClick); };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <Services />
        <SpareParts />
        <Brands />
        <WhyUs />
        <Milestones />
        <Process />
        <InteractiveBike />
        <WheelShowcase />
        <Estimator />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Booking />
        <Emergency />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
