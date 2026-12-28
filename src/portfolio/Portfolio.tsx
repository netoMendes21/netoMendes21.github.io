import "./styles/styles.css";
import { useTheme } from "./hooks/useTheme.ts";
import { AuroraBackground } from "./components/AuroraBackground.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { About } from "./components/About.tsx";
import { Skills } from "./components/Skills.tsx";
import { Projects } from "./components/Projects.tsx";
import { Contact } from "./components/Contact.tsx";
import { Footer } from "./components/Footer.tsx";

export default function Portfolio() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <AuroraBackground theme={theme} />
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
