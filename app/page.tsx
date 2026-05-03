import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Software from "@/components/Software";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <About />
      <Skills />
      <Software />
      <Experience />
    </main>
  );
}
