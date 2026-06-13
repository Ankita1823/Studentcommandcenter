"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { GlassCard } from "./GlassCard";

export const GoalsCard = () => {
  const dailyGoal = 4;
  const completed = 3;
  const percentage = Math.round((completed / dailyGoal) * 100);

  return (
    <GlassCard
      transition={{ delay: 0.3 }}
      glowColor="rgba(99,102,241,0.4)"
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500"
             style={{ boxShadow: "0 0 20px rgba(99,102,241,0.4)" }}>
          <Target className="h-5 w-5 text-white" />
        </div>
        <h2 className="text-lg font-semibold gradient-text-alt">Today&apos;s Goal</h2>
      </div>

      <div className="mb-6 space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="text-4xl font-bold gradient-text">{completed}</span>
          <span className="text-xl text-gray-400">/ {dailyGoal} hrs</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-emerald-400 font-medium">{percentage}% complete</span>
        </div>
      </div>

      <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1.5,
            delay: 0.5,
            type: "spring",
            stiffness: 80,
            damping: 15,
          }}
          style={{
            boxShadow: "0 0 10px rgba(168,85,247,0.6), 0 0 20px rgba(34,211,238,0.4)"
          }}
        />
      </div>
    </GlassCard>
  );
};
