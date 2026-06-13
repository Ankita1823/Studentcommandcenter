"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const weeks = 12;
const days = 7;

const generateHeatmapData = () => {
  const data: number[] = [];
  for (let i = 0; i < weeks * days; i++) {
    const rand = Math.random();
    if (rand > 0.8) data.push(4);
    else if (rand > 0.6) data.push(3);
    else if (rand > 0.4) data.push(2);
    else if (rand > 0.2) data.push(1);
    else data.push(0);
  }
  return data;
};

const heatmapData = generateHeatmapData();

const getColor = (level: number) => {
  switch (level) {
    case 0:
      return "bg-white/10";
    case 1:
      return "bg-purple-900/50";
    case 2:
      return "bg-purple-600/70";
    case 3:
      return "bg-purple-500";
    case 4:
      return "bg-purple-400";
    default:
      return "bg-white/10";
  }
};

export const LearningActivity = () => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.2 }}
      whileHover={{ y: -2 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Learning Activity</h2>
        <span className="text-xs text-gray-400">Last 12 weeks</span>
      </div>

      <div className="flex gap-1">
        {Array.from({ length: weeks }).map((_, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-1">
            {Array.from({ length: days }).map((_, dayIdx) => {
              const index = weekIdx * days + dayIdx;
              const level = heatmapData[index];
              return (
                <motion.div
                  key={dayIdx}
                  className={cn("h-2 w-2 rounded-sm", getColor(level))}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                    delay: 0.3 + index * 0.005,
                  }}
                  whileHover={{ scale: 1.5 }}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {[
          { label: "Total Hours", value: "124.5" },
          { label: "Courses Done", value: "18" },
          { label: "Avg Score", value: "94%" },
        ].map((stat, i) => (
          <div key={i} className="space-y-1">
            <div className="text-xs text-gray-400">{stat.label}</div>
            <motion.div
              className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              {stat.value}
            </motion.div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
