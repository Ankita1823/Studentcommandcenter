"use client";

import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { MobileNav } from "@/components/MobileNav";
import { PageHeader } from "@/components/PageHeader";
import { GlassCard } from "@/components/GlassCard";
import { Code2, Brain, Layers, Zap, Globe, Terminal } from "lucide-react";

const courses = [
  { id: 1, title: "Advanced React Patterns", progress: 75, time: "2h 30m left", icon: Code2, color: "from-purple-500 to-indigo-500" },
  { id: 2, title: "Machine Learning Fundamentals", progress: 40, time: "5h 15m left", icon: Brain, color: "from-blue-500 to-cyan-500" },
  { id: 3, title: "Three.js & WebGL", progress: 60, time: "3h 00m left", icon: Layers, color: "from-pink-500 to-rose-500" },
  { id: 4, title: "System Design", progress: 25, time: "8h 45m left", icon: Zap, color: "from-orange-500 to-red-500" },
  { id: 5, title: "Web3 & Solidity", progress: 50, time: "4h 20m left", icon: Globe, color: "from-emerald-500 to-teal-500" },
  { id: 6, title: "Rust for Beginners", progress: 10, time: "12h 00m left", icon: Terminal, color: "from-amber-500 to-yellow-500" },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="flex">
        <Nav />
        <main className="flex-1 p-4 md:p-8 pb-28 md:pb-8">
          <div className="mx-auto max-w-6xl">
            <PageHeader
              title="Your Courses"
              description="Track your progress and continue learning"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <GlassCard className="hover:border-white/20 transition-all">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${course.color} shadow-lg`}>
                        <course.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{course.title}</h3>
                        <p className="text-sm text-gray-400">{course.time}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>Progress</span>
                        <span className="text-white font-semibold">{course.progress}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${course.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, delay: index * 0.1, type: "spring" }}
                        />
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
