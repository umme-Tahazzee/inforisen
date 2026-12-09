import Footer from "@/layout/Footer";
import Navbar from "@/layout/Header";
import Advantages from "@/sections/Advantages";
import Benefits from "@/sections/Benefits";
import Countries from "@/sections/Countries";
import Hero from "@/sections/Hero";
import Payments from "@/sections/Payments";
import Services from "@/sections/Service";
import Stats from "@/sections/Stats";
import Steps from "@/sections/Steps";
import Story from "@/sections/Story";
import Testimonials from "@/sections/Testimonial";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0B0B]">
      <Navbar />
      <Hero />
      <Stats/>
      <Services/>
      <Steps/>
      <Payments/>
      <Story/>
      <Advantages/>
      <Benefits/>
      <Testimonials/>
      <Countries/>
      <Footer/>
    </main>
  );
}
