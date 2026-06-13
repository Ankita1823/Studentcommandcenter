"use client";

import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { MobileNav } from "@/components/MobileNav";
import { PageHeader } from "@/components/PageHeader";
import { GlassCard } from "@/components/GlassCard";
import { Calendar, Clock } from "lucide-react";

const schedule = [
  { id: 1, time: "09:00 - 10:30", title: "Advanced React Patterns", type: "Live Session", color: "from-purple-500 to-indigo-500" },
  { id: 2, time: "11:00 - 12:30", title: "Machine Learning Fundamentals", type: "Self-paced", color: "from-blue-500 to-cyan-500" },
  { id: 3, time: "14:00 - 15:30", title: "Three.js & WebGL", type: "Lab Session", color: "from-pink-500 to-rose-500" },
  { id: 4, time: "16:00 - 17:30", title: "System Design", type: "Q&A", color: "from-orange-500 to-red-500" },
  { id: 5, time: "19:00 - 20:30", title: "Web3 & Solidity", type: "Workshop", color: "from-emerald-500 to-teal-500" },
];

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="flex">
        <Nav />
        <main className="flex-1 p-4 md:p-8 pb-28 md:pb-8">
          <div className="mx-auto max-w-4xl">
            <PageHeader
              title="Your Schedule"
              description="Plan your learning sessions and stay on track"
            />
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard>
                    <div className="flex items-center gap-6">
                      <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg shrink-0`}>
                        <Calendar className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-semibold">{item.title}</h3>
                          <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-300">
                            {item.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Clock className="h-4 w-4" />
                          <span>{item.time}</span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
