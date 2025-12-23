import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Destinations />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
