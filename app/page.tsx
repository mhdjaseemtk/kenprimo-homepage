import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Vision } from "@/components/Vision";
import { Services } from "@/components/Services";
import { Pillars } from "@/components/Pillars";
import { Proposal } from "@/components/Proposal";
import { Cases } from "@/components/Cases";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Vision />
        <Services />
        <Pillars />
        <Proposal />
        <Cases />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
