import { Suspense } from "react";
import Benefits from "@/components/landing/Benefits";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import OpenAppFromQr from "@/components/landing/OpenAppFromQr";
import Savings from "@/components/landing/Savings";
import ScrollReveal from "@/components/landing/ScrollReveal";
import StickyCta from "@/components/landing/StickyCta";
import Steps from "@/components/landing/Steps";

// Each section below the hero is its own Suspense boundary, so React hydrates them one by
// one and the phone stays responsive in between, instead of one long task for the page.
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <Suspense>
          <Benefits />
        </Suspense>
        <Suspense>
          <Savings />
        </Suspense>
        <Suspense>
          <Steps />
        </Suspense>
        <Suspense>
          <Faq />
        </Suspense>
        <Suspense>
          <FinalCta />
        </Suspense>
      </main>
      <Footer />
      <Suspense>
        <StickyCta />
      </Suspense>
      <ScrollReveal />
      <OpenAppFromQr />
    </>
  );
}
