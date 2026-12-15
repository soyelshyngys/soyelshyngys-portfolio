import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { LanguageProvider } from "@/hooks/useLanguage";

const Index = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
    <LanguageProvider>
      <div className="min-h-screen flex flex-col font-sans bg-gradient-to-br from-background to-background/95">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <Projects />
          <TechStack />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />

        <ThemeToggle />
        <LanguageToggle />
      </div>
    </LanguageProvider>
  </ThemeProvider>
);

export default Index;
