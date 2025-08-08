import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GreetingWord {
  id: number;
  text: string;
  top: number;
  left: number;
  delay: number;
}

const GlobalGreeting = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [greetings, setGreetings] = useState<GreetingWord[]>([]);
  const [showWelcome, setShowWelcome] = useState(false);
  const [hideGreetings, setHideGreetings] = useState(false);

  const greetingWords = [
    'Hello',      // English
    'नमस्ते',      // Hindi (Namaste)
    'Hola',       // Spanish
    'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', // Punjabi (Sat Sri Akal)
    'Bonjour',    // French
    '你好',         // Mandarin (Nǐ hǎo)
    'مرحبا',      // Arabic (Marhaban)
    'Olá',        // Portuguese
    'Guten Tag',  // German
    'こんにちは',   // Japanese (Konnichiwa)
    'Ciao',       // Italian
    'Привет',     // Russian (Privet)
    '안녕하세요',   // Korean (Annyeonghaseyo)
    'สวัสดี',      // Thai (Sawadee)
    'Merhaba'     // Turkish
  ];

  useEffect(() => {
    setIsVisible(true);
    
    // Create greeting words with circular positioning to prevent overlaps
    const newGreetings = greetingWords.map((text, index) => {
      const angle = (index / greetingWords.length) * 2 * Math.PI;
      const radius = 35; // Percentage from center
      const centerX = 50;
      const centerY = 50;
      
      // Calculate position on circle
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      
      // Ensure positions are within bounds
      const left = Math.max(10, Math.min(90, x));
      const top = Math.max(10, Math.min(90, y));
      
      return {
        id: index,
        text,
        top,
        left,
        delay: index * 0.3, // Sequential delay of 300ms between each greeting
      };
    });
    
    setGreetings(newGreetings);
    
    // Hide greetings after all have appeared and stayed visible
    const totalAnimationTime = greetingWords.length * 300 + 2000; // All delays + 2s hold
    setTimeout(() => {
      setHideGreetings(true);
    }, totalAnimationTime);
    
    // Show welcome message after greetings fade out
    const welcomeDelay = totalAnimationTime + 800; // + fade out time
    setTimeout(() => {
      setShowWelcome(true);
    }, welcomeDelay);
    
    // Hide everything after welcome message
    const totalTime = welcomeDelay + 2500; // Welcome message + 2.5s hold
    setTimeout(() => {
      setIsVisible(false);
    }, totalTime);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-black/70 via-deep-charcoal/80 to-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Sequential Greetings with no overlap */}
        {!hideGreetings && greetings.map((greeting) => (
          <motion.span
            key={greeting.id}
            className="absolute text-white font-semibold text-3xl md:text-4xl lg:text-5xl xl:text-6xl whitespace-nowrap"
            style={{
              top: `${greeting.top}%`,
              left: `${greeting.left}%`,
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
            initial={{ 
              opacity: 0, 
              scale: 0.3, 
              y: 50,
              filter: 'blur(10px)'
            }}
            animate={hideGreetings ? { 
              opacity: 0, 
              scale: 0.3, 
              y: -30,
              filter: 'blur(5px)'
            } : { 
              opacity: [0, 1, 0.8, 0.6],
              scale: [0.3, 1.2, 1, 0.9],
              y: [50, -10, 0, 5],
              filter: ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(2px)'],
              textShadow: [
                '0 0 0px rgba(255,255,255,0)',
                '0 0 20px rgba(0,212,255,0.8)',
                '0 0 10px rgba(0,212,255,0.4)',
                '0 0 5px rgba(255,255,255,0.2)'
              ]
            }}
            transition={hideGreetings ? { 
              duration: 0.8, 
              ease: "easeInOut" 
            } : { 
              duration: 2,
              delay: greeting.delay,
              ease: "easeOut",
              times: [0, 0.3, 0.7, 1]
            }}
          >
            {greeting.text}
          </motion.span>
        ))}

        {/* Welcome Message */}
        {showWelcome && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ zIndex: 10 }}
          >
            <div className="text-center bg-black/70 px-8 py-6 rounded-2xl shadow-2xl border border-white/10">
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Welcome to My Portfolio
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Explore my work in cloud security, AI/ML, and full-stack development
              </motion.p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default GlobalGreeting;