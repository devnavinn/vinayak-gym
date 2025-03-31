import dynamic from "next/dynamic";
const Hero = dynamic(() => import("@/components/hero"));
const Explore = dynamic(() => import("@/components/explore"));
const AboutUs = dynamic(() => import("@/components/aboutus"));
export default function Home() {
  return (
    <main>
      <Hero />
      <Explore />
      <AboutUs />
    </main>
  );
}
