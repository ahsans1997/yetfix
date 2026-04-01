import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";

export async function generateMetadata() {
  return {
    title: "YetFix | Home",
  };
}

export default function Home() {

  return (
    <>
      <Hero />
      <About />
      <Services />
    </>
  );
}
