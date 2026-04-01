import About from "@/components/about/About";

export async function generateMetadata() {
  return {
    title: "YetFix | About",
  };
}

export default function AboutPage() {
  return <About />;
}