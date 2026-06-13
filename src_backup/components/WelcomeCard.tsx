"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";

const quotes = [
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Learning never exhausts the mind. — Leonardo da Vinci",
  "The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
];

export const WelcomeCard = () => {
  const quoteOfTheDay = quotes[new Date().getDate() % quotes.length];
  const streakDays = 14;
  const circumference = 2 * Math.PI * 45;
  const progress = (streakDays / 21) * circumference;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    x.set(e.clientX - rect.left - centerX);
    y.set(e.clientY - rect.top - centerY);
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ y: -4, boxShadow: "0 0 40px rgba(34, 211, 238, 0.25)" }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-32 opacity-20"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(168, 85, 247, 0.3), transparent 40%)",
          x: mouseXSpring,
          y: mouseYSpring,
        }}
      />
      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-purple-300">
            <Sparkles className="h-4 w-4" />
            Good {new Date().getHours() < 12 ? "Morning" : new Date().getHours() < 17 ? "Afternoon" : "Evening"}, Alex!
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome to your Learning Command Center
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            {quoteOfTheDay}
          </p>
        </div>

        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: streakDays / 21 }}
              transition={{ duration: 2, delay: 0.2, type: "spring" }}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: circumference - progress,
              }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">{streakDays}</span>
            <span className="text-xs text-gray-400">Day Streak</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
