import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Rooms from "@/components/Rooms";
import SwimmingPool from "@/components/SwimmingPool";
import Amenities from "@/components/Amenities";
import Dining from "@/components/Dining";
import Gallery from "@/components/Gallery";
import Events from "@/components/Events";
import Testimonials from "@/components/Testimonials";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col gap-24 py-12">
        <Hero />
        <About />
        <WhyUs />
        <Rooms />
        <SwimmingPool />
        <Amenities />
        <Dining />
        <Gallery />
        <Events />
        <Testimonials />
        <BookingForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
