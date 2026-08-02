import { useState } from "react";

import "./index.css";

import CustomCursor from "./components/ui/CustomCursor";
import Navbar from "./components/navbar/Navbar";
import LoadingScreen from "./components/loading/LoadingScreen";
import BackToTop from "./components/ui/BackToTop";
import UniverseScene from "./scenes/UniverseScene";
import ScrollProgress from "./components/ui/ScrollProgress";
import Certificates from "./components/certificates/Certificates";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Timeline from "./components/timeline/Timeline";
import Contact from "./components/contact/Contact";
import Footer from "./components/contact/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <LoadingScreen
        onFinish={() => setLoading(false)}
      />
    );
  }

  return (
    <>
      <CustomCursor />

      <Navbar />

      <ScrollProgress />

      <UniverseScene />

      <main className="app">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certificates />
        <Contact />
        <Footer />
      </main>

      <BackToTop />
    </>
  );
}