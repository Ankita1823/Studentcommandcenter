"use client";

import { motion } from "framer-motion";
import { seededRandom } from "@/lib/utils";

export const BackgroundParticles = () => {
  const particles = Array.from({ length: 50 }, (_, i) => {
    const seed1 = seededRandom(i * 12345 + 1);
    const seed2 = seededRandom(i * 12345 + 2);
    const seed3 = seededRandom(i * 12345 + 3);
    const seed4 = seededRandom(i * 12345 + 4);
    
    return {
      id: i,
      size: seed1 * 40 + 10,
      left: `${seed2 * 100}%`,
      top: `${seed3 * 100}%`,
      duration: seed4 * 30 + 15,
      delay: seededRandom(i * 12345 + 5) * 10,
      color: i % 3 === 0 ? "from-purple-500/20 to-pink-500/20" : i % 3 === 1 ? "from-cyan-500/20 to-blue-500/20" : "from-amber-500/20 to-orange-500/20",
    };
  });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-cyan-900/10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-3xl" />
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full bg-gradient-to-br ${particle.color} blur-md`}
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -50, 0, 50, 0],
            x: [0, 30, 0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
