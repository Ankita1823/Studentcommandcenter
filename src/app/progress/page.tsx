"use client";

import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { MobileNav } from "@/components/MobileNav";
import { PageHeader } from "@/components/PageHeader";
import { GlassCard } from "@/components/GlassCard";
import { TrendingUp, Trophy, Clock, Target } from "lucide-react";

const stats = [
  { label: "Total Hours", value: "124.5", icon: Clock },
  { label: "Courses Completed", value: "18", icon: Trophy },
  { label: "Current Streak", value: "14 days", icon: TrendingUp },
  { label: "Weekly Goal", value: "75%", icon: Target },
];

const weeklyData = [
  { day: "Mon", hours: 3.2 },
  { day: "Tue", hours: 4.1 },
  { day: "Wed", hours: 2.8 },
  { day: "Thu", hours: 5.5 },
  { day: "Fri", hours: 3.9 },
  { day: "Sat", hours: 6.2 },
  { day: "Sun", hours: 4.8 },
];

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="flex">
        <Nav />
        <main className="flex-1 p-4 md:p-8 pb-28 md:pb-8">
          <div className="mx-auto max-w-6xl">
            <PageHeader
              title="Learning Progress"
              description="Track your learning journey and see your improvement"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 shadow-lg">
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
            <GlassCard className="mb-6">
              <h3 className="text-lg font-semibold mb-6">Weekly Activity</h3>
              <div className="flex items-end justify-between h-48 gap-2">
                {weeklyData.map((item, index) => {
                  const maxHours = Math.max(...weeklyData.map(d => d.hours));
                  const height = (item.hours / maxHours) * 100;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: `${height}%` }}
                      transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                      className="flex-1 bg-gradient-to-t from-purple-500 to-cyan-500 rounded-t-xl hover:opacity-80 transition-opacity"
                    />
                  );
                })}
              </div>
              <div className="flex justify-between mt-4 text-sm text-gray-400">
                {weeklyData.map((item) => (
                  <span key={item.day}>{item.day}</span>
                ))}
              </div>
            </GlassCard>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
