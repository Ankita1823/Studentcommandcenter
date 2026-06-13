"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

const weeks = 12;
const days = 7;

// Stable deterministic seed to prevent hydration mismatch
const seededRandom = (seed: number) => {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
};

const generateHeatmapData = () => {
  const rand = seededRandom(12345);
  const data: number[] = [];
  for (let i = 0; i < weeks * days; i++) {
    const r = rand();
    if (r > 0.8) data.push(4);
    else if (r > 0.6) data.push(3);
    else if (r > 0.4) data.push(2);
    else if (r > 0.2) data.push(1);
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
      return "bg-cyan-800/60";
    case 2:
      return "bg-cyan-600";
    case 3:
      return "bg-cyan-400";
    case 4:
      return "bg-gradient-to-br from-cyan-400 to-purple-400";
    default:
      return "bg-white/10";
  }
};

export const LearningActivity = () => {
  return (
    <GlassCard transition={{ delay: 0.2 }} glowColor="rgba(34,211,238,0.3)">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold gradient-text-alt">Learning Activity</h2>
        <span className="text-sm text-gray-400 font-medium">Last 12 weeks</span>
      </div>

      <div className="flex gap-1.5">
        {Array.from({ length: weeks }).map((_, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-1.5">
            {Array.from({ length: days }).map((_, dayIdx) => {
              const index = weekIdx * days + dayIdx;
              const level = heatmapData[index];
              return (
                <motion.div
                  key={dayIdx}
                  className={cn("h-3 w-3 rounded-md transition-all", getColor(level))}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                    delay: 0.3 + index * 0.003,
                  }}
                  whileHover={{ 
                    scale: 1.7, 
                    zIndex: 10, 
                    boxShadow: level > 0 ? "0 0 10px rgba(34,211,238,0.6)" : "none" 
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        {[
          { label: "Total Hours", value: "124.5", gradient: "gradient-text" },
          { label: "Courses Done", value: "18", gradient: "gradient-text-alt" },
          { label: "Avg Score", value: "94%", gradient: "gradient-text-warm" },
        ].map((stat, i) => (
          <div key={i} className="space-y-2">
            <div className="text-sm text-gray-400">{stat.label}</div>
            <motion.div
              className={cn("text-3xl font-bold", stat.gradient)}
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
    </GlassCard>
  );
};
