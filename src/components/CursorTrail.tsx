import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CursorTrail = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    let trailId = 0;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Add new position to trail
      setTrail(prev => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: trailId }];
        trailId++;
        
        // Keep only last 10 positions
        if (newTrail.length > 10) {
          return newTrail.slice(-10);
        }
        return newTrail;
      });
    };

    window.addEventListener("mousemove", updateMousePosition);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Main cursor dot */}
      <motion.div
        className="absolute w-3 h-3 bg-electric-blue rounded-full"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      
      {/* Cursor trail */}
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          className="absolute w-1 h-1 bg-electric-blue rounded-full"
          style={{
            x: point.x - 2,
            y: point.y - 2,
            opacity: (index + 1) / trail.length,
            scale: (index + 1) / trail.length,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: (index + 1) / trail.length, scale: (index + 1) / trail.length }}
          transition={{ duration: 0.1 }}
        />
      ))}
    </div>
  );
};

export default CursorTrail; 