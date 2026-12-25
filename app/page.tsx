import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Recognition } from "@/components/Recognition";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { getSiteQr } from "@/lib/qr";

export default async function Home() {
  const qr = await getSiteQr();

  return (
    <>
      <ScrollProgress />
      <Nav qr={qr} />
      <main>
        <Hero />
        <Recognition />
        <Projects />
        <Experience />
        <Skills />
        <Contact qr={qr} />
      </main>
      <Footer />
    </>
  );
}
