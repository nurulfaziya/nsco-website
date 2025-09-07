'use client';

import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Service from "@/components/Service";
import Team from "@/components/Team";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Service />
      <Team />
      <Contact />
      <Footer />
    </>
  );
}
