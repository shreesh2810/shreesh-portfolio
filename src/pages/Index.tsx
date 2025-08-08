import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingActionButton from "@/components/FloatingActionButton";
import AnimatedBackground from "@/components/AnimatedBackground";
import LoadingAnimation from "@/components/LoadingAnimation";
import CursorTrail from "@/components/CursorTrail";
import GlobalGreeting from "@/components/GlobalGreeting";
import Feedback from "@/components/Feedback";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <GlobalGreeting />
      {isLoading && <LoadingAnimation onComplete={handleLoadingComplete} />}
      <motion.div 
        className="min-h-screen bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      >
        <AnimatedBackground />
        <CursorTrail />
        <Navigation />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Feedback />
        <Footer />
        <FloatingActionButton />
      </motion.div>
    </>
  );
};

export default Index;
