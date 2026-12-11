import { BenefitsBlur } from "@/components/BenefitsBlur";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { Specialties } from "@/components/Specialties";
import { WhyUs } from "@/components/WhyUs";
import { StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <Experience>
      <Header />
      <main>
        <Hero />
        <Treatments />
        <WhyUs />
        <Specialties />
        <BenefitsBlur />
      </main>
      <Footer />
      <StructuredData />
    </Experience>
  );
}
