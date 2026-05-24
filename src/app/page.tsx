import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Manifesto from "@/components/Manifesto";
import Shows from "@/components/Shows";
import Episodes from "@/components/Episodes";
import Voices from "@/components/Voices";
import Pitch from "@/components/Pitch";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Ticker />
        <Manifesto />
        <Shows />
        <Episodes />
        <Voices />
        <Pitch />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
