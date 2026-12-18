import { BenefitsBlur } from "@/components/BenefitsBlur";
import { Brands } from "@/components/Brands";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Treatments } from "@/components/Treatments";
import { Specialties } from "@/components/Specialties";
import { Technology } from "@/components/Technology";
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
        <Technology />
        <Brands />
        <BenefitsBlur />
      </main>
      <Footer />
      <StructuredData />
    </Experience>
  );
}
