import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { TextScroll } from "@/components/ui/text-scroll";
import { TypingAnimation } from "@/components/ui/typing-animation";

const Hero = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Elegant background */}
      <div className="absolute inset-0 bg-gradient-dark">
        <div className="absolute inset-0 bg-gradient-glow opacity-20"></div>
      </div>
      
      {/* Enhanced floating particles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-electric-blue rounded-full opacity-50 float-animation"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-emerald-green rounded-full opacity-40 float-animation" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-purple-500 rounded-full opacity-30 float-animation" style={{ animationDelay: '4s' }}></div>
        
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-electric-blue rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:space-y-8"
          >
            <motion.h1 
              className="heading-primary"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="gradient-text">Shreesh</span>{" "}
              <span className="text-primary">Pandey</span>
            </motion.h1>
            
            <motion.h2 
              className="heading-secondary text-secondary font-medium leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <TypingAnimation
                texts={[
                  "Building AI/ML systems that matter",
                  "Crafting intelligent cloud security solutions",
                  "Developing secure, scalable applications",
                  "Specializing in Data Science & Analytics"
                ]}
                typingSpeed={100}
                deletingSpeed={50}
                pauseDuration={2000}
                className="gradient-secondary"
              />
            </motion.h2>
            
            <motion.p 
              className="body-large max-w-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Software Engineer specializing in AI/ML systems, Data Science, 
              Azure Cloud Security, and full-stack development. Currently pursuing Computer Engineering 
              at Thapar Institute of Engineering and Technology.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button
                className="btn-primary-enhanced group"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              

            </motion.div>
          </motion.div>

          {/* Right Visual Elements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center space-y-6 lg:space-y-8"
          >
            {/* Animated skill tags */}
            <div className="w-full max-w-2xl">
              <div className="bg-card/20 rounded-full px-6 py-3 border border-border/30 backdrop-blur-sm">
                <div className="flex items-center space-x-4 text-sm overflow-hidden">
                  <div className="flex space-x-4 animate-marquee" style={{ '--duration': '20s' } as any}>
                    <span className="text-emerald-green whitespace-nowrap">AI/ML</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-pink-400 whitespace-nowrap">Data Science</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-purple-400 whitespace-nowrap">Full-Stack Development</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-electric-blue whitespace-nowrap">Cloud Security</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-orange-400 whitespace-nowrap">DevOps</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-cyan-400 whitespace-nowrap">Azure</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-yellow-400 whitespace-nowrap">React</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-red-400 whitespace-nowrap">FastAPI</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="glass-card hover:scale-110 transition-transform duration-300" asChild>
                <a href="https://github.com/shreesh2810" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="glass-card hover:scale-110 transition-transform duration-300" asChild>
                <a href="https://linkedin.com/in/shreesh2810" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" className="glass-card hover:scale-110 transition-transform duration-300" asChild>
                <a href="mailto:shreesh281801@gmail.com">
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Elegant scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border border-electric-blue rounded-full flex justify-center">
          <motion.div 
            className="w-1 h-3 bg-electric-blue rounded-full mt-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;