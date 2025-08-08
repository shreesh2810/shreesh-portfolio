import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Star, Sparkles } from "lucide-react";

// Confetti component
const Confetti = ({ isActive }: { isActive: boolean }) => {
  const colors = [
    'bg-electric-blue',
    'bg-emerald-green', 
    'bg-purple-500',
    'bg-yellow-400',
    'bg-pink-400',
    'bg-cyan-400',
    'bg-orange-400'
  ];

  return (
    <AnimatePresence>
      {isActive && (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
          {[...Array(150)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${colors[i % colors.length]} rounded-sm`}
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
              }}
              initial={{ 
                y: -10,
                x: Math.random() * window.innerWidth,
                rotate: 0,
                opacity: 1
              }}
              animate={{
                y: window.innerHeight + 10,
                x: Math.random() * window.innerWidth,
                rotate: [0, 360, 720],
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                ease: "easeOut",
                delay: Math.random() * 0.5
              }}
              onAnimationComplete={() => {
                // Remove confetti after animation
              }}
            />
          ))}
          
          {/* Larger confetti pieces */}
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={`large-${i}`}
              className={`absolute w-3 h-3 ${colors[i % colors.length]} rounded-md`}
              style={{
                left: `${Math.random() * 100}%`,
                top: '-15px',
              }}
              initial={{ 
                y: -15,
                x: Math.random() * window.innerWidth,
                rotate: 0,
                opacity: 1,
                scale: 1
              }}
              animate={{
                y: window.innerHeight + 15,
                x: Math.random() * window.innerWidth,
                rotate: [0, 180, 360, 540],
                opacity: [1, 1, 0],
                scale: [1, 1.2, 0.8]
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                ease: "easeOut",
                delay: Math.random() * 1
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};

const Feedback = () => {
  const [showCelebration, setShowCelebration] = useState(false);
  const [moveCount, setMoveCount] = useState(0);
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);

  const messages = [
    "No 😞",
    "Really? 🤔",
    "Are you sure? 😢",
    "Please no! 😭",
    "Don't be mean! 🥺",
    "Come on... 😟",
    "Pretty please? 🙏"
  ];

  const moveButton = () => {
    const maxX = 200;
    const maxY = 100;
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    setButtonPosition({ x: randomX, y: randomY });
    setMoveCount(prev => prev + 1);
  };

  const tryToClickNo = () => {
    moveButton();
    
    if (moveCount > 8) {
      alert("Okay, okay! You really don't like it? 😢 But thanks for trying my portfolio anyway! Maybe you'll change your mind? 😉");
    }
  };

  const celebrate = () => {
    setShowCelebration(true);
    setShowConfetti(true);
    
    // Stop confetti after 4 seconds
    setTimeout(() => {
      setShowConfetti(false);
    }, 4000);
  };

  const reset = () => {
    setShowCelebration(false);
    setMoveCount(0);
    setButtonPosition({ x: 0, y: 0 });
  };

  return (
    <>
      <Confetti isActive={showConfetti} />
      <section className="relative py-16 overflow-hidden bg-surface-darker border-t border-border/20">
        {/* Elegant background with subtle particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-blue rounded-full opacity-30 float-animation"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-emerald-green rounded-full opacity-20 float-animation" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-500 rounded-full opacity-25 float-animation" style={{ animationDelay: '4s' }}></div>
          
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-electric-blue rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center glass-card rounded-2xl p-8 lg:p-12 border border-border/30 shadow-elegant"
          >
            <AnimatePresence mode="wait">
              {!showCelebration ? (
                <motion.div
                  key="initial"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <motion.h2
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-bold text-foreground mb-8"
                  >
                    Did you like my portfolio?
                  </motion.h2>
                  
                  <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative h-20">
                    <motion.div
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={celebrate}
                        className="bg-gradient-primary hover:scale-105 transition-transform duration-300 shadow-elegant px-8 py-4 text-lg font-semibold rounded-full"
                      >
                        <Heart className="w-5 h-5 mr-2" />
                        Yes! I loved it! 🎉
                      </Button>
                    </motion.div>
                    
                    <motion.div
                      style={{
                        transform: `translate(${buttonPosition.x}px, ${buttonPosition.y}px) scale(${1 - moveCount * 0.05})`
                      }}
                      onMouseEnter={moveButton}
                      onClick={tryToClickNo}
                    >
                      <Button
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-white transition-all duration-300 px-8 py-4 text-lg font-semibold rounded-full"
                      >
                        {messages[Math.min(moveCount, messages.length - 1)]}
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="celebration"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="space-y-6"
                >
                  <motion.div
                    initial={{ y: -50 }}
                    animate={{ y: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="flex items-center justify-center gap-4 mb-6"
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                    >
                      <Star className="w-12 h-12 text-yellow-400" />
                    </motion.div>
                    <h1 className="text-5xl md:text-6xl font-bold text-yellow-400">
                      YAYYY!
                    </h1>
                    <motion.div
                      animate={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                    >
                      <Sparkles className="w-12 h-12 text-yellow-400" />
                    </motion.div>
                  </motion.div>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl text-foreground mb-4"
                  >
                    Thank you so much! I'm thrilled you enjoyed it! ✨
                  </motion.p>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg text-muted-foreground mb-8"
                  >
                    Your support means the world to me! 🌟
                  </motion.p>
                  
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      onClick={reset}
                      className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-300 px-6 py-3 rounded-full"
                    >
                      Ask someone else? 😉
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Feedback;
