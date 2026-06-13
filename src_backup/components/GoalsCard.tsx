"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";

export const GoalsCard = () => {
  const dailyGoal = 4;
  const completed = 3;
  const percentage = Math.round((completed / dailyGoal) * 100);

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
      whileHover={{ y: -2, boxShadow: "0 0 40px rgba(99, 102, 241, 0.25)" }}
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500">
          <Target className="h-4 w-4 text-white" />
        </div>
        <h2 className="text-lg font-semibold">Today's Goal</h2>
      </div>

      <div className="mb-6 space-y-2">
        <div className="flex items-baseline justify-between">
          <span className="text-3xl font-bold">{completed}</span>
          <span className="text-xl text-gray-500">/ {dailyGoal} hrs</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="text-green-400">{percentage}% complete</span>
        </div>
      </div>

      <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, type: "spring" }}
        />
      </div>
    </motion.div>
  );
};
