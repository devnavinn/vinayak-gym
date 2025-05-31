import dynamic from "next/dynamic";
const Hero = dynamic(() => import("@/components/hero"));
const Explore = dynamic(() => import("@/components/explore"));
const AboutUs = dynamic(() => import("@/components/aboutus"));
const Feature = dynamic(() => import("@/components/features"));
const Testimonial = dynamic(() => import("@/components/testimonial"));
const ContactUs = dynamic(() => import("@/components/contactus"));
const Navbar = dynamic(() => import("@/components/layout/navbar"));
const Footer = dynamic(() => import("@/components/layout/footer"));
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Explore />
      <AboutUs />
      <Feature />
      <Testimonial />
      <ContactUs />
      <Footer />
    </main>
  );
}
