import dynamic from "next/dynamic";
const Hero = dynamic(() => import("@/components/hero"));
export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
