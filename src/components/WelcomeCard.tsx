"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GlassCard } from "./GlassCard";

const quotes = [
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Learning never exhausts the mind. — Leonardo da Vinci",
  "The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
];

export const WelcomeCard = () => {
  const [timeOfDay, setTimeOfDay] = useState<string>("Evening");
  const [quoteOfTheDay, setQuoteOfTheDay] = useState<string>(quotes[0]);
  const [isMounted, setIsMounted] = useState(false);
  const streakDays = 14;
  const circumference = 2 * Math.PI * 45;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 30 });

  useEffect(() => {
    setIsMounted(true);
    const now = new Date();
    const hour = now.getHours();
    const tod = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";
    setTimeOfDay(tod);
    setQuoteOfTheDay(quotes[now.getDate() % quotes.length]);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <GlassCard
      className="overflow-hidden"
      onMouseMove={handleMouseMove}
      glowColor="rgba(34, 211, 238, 0.4)"
    >
      <motion.div
        className="pointer-events-none absolute -inset-32 opacity-30"
        style={{
          background:
            "radial-gradient(700px circle at var(--mouse-x) var(--mouse-y), rgba(34,211,238,0.4), transparent 40%)",
          x: mouseXSpring,
          y: mouseYSpring,
        }}
      />
      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-cyan-300">
            <Sparkles className="h-4 w-4 animate-pulse" />
            Good {isMounted ? timeOfDay : "Evening"}, Alex!
          </div>
          <h1 className="text-3xl font-semibold tracking-tight gradient-text">
            Welcome to your Learning Command Center
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            {isMounted ? quoteOfTheDay : quotes[0]}
          </p>
        </div>

        <div className="relative flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-xl" />
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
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
              stroke="url(#streak-gradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: streakDays / 21 }}
              transition={{
                duration: 2,
                delay: 0.2,
                type: "spring",
                stiffness: 100,
                damping: 15,
              }}
              style={{ strokeDasharray: circumference }}
            />
            <defs>
              <linearGradient
                id="streak-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold gradient-text">{streakDays}</span>
            <span className="text-xs text-gray-400 uppercase tracking-wider">Day Streak</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
