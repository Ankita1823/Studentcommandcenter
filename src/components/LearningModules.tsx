"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  Code2,
  Brain,
  Layers,
  Zap,
  Globe,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

interface Course {
  id: string;
  title: string;
  progress: number;
  time: string;
  icon: React.ReactNode;
  gradient: string;
}

const courses: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 75,
    time: "2h 30m left",
    icon: <Code2 className="h-5 w-5" />,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: "2",
    title: "Machine Learning Fundamentals",
    progress: 40,
    time: "5h 15m left",
    icon: <Brain className="h-5 w-5" />,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "3",
    title: "Three.js & WebGL",
    progress: 60,
    time: "3h 00m left",
    icon: <Layers className="h-5 w-5" />,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: "4",
    title: "System Design",
    progress: 25,
    time: "8h 45m left",
    icon: <Zap className="h-5 w-5" />,
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "5",
    title: "Web3 & Solidity",
    progress: 50,
    time: "4h 20m left",
    icon: <Globe className="h-5 w-5" />,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "6",
    title: "Rust for Beginners",
    progress: 10,
    time: "12h 00m left",
    icon: <Terminal className="h-5 w-5" />,
    gradient: "from-amber-500 to-yellow-500",
  },
];

const CourseCard = ({ course, index }: { course: Course; index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const getGlowColor = (gradient: string) => {
    if (gradient.includes("purple") || gradient.includes("indigo")) return "rgba(168, 85, 247, 0.4)";
    if (gradient.includes("blue") || gradient.includes("cyan")) return "rgba(34, 211, 238, 0.4)";
    if (gradient.includes("pink") || gradient.includes("rose")) return "rgba(236, 72, 153, 0.4)";
    if (gradient.includes("orange") || gradient.includes("red")) return "rgba(249, 115, 22, 0.4)";
    if (gradient.includes("emerald") || gradient.includes("teal")) return "rgba(16, 185, 129, 0.4)";
    if (gradient.includes("amber") || gradient.includes("yellow")) return "rgba(251, 191, 36, 0.4)";
    return "rgba(168, 85, 247, 0.4)";
  };

  return (
    <GlassCard
      key={course.id}
      className="p-0 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.05,
      }}
      glowColor={getGlowColor(course.gradient)}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-16 opacity-25"
        style={{
          background: `radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), ${getGlowColor(course.gradient)}, transparent 40%)`,
          x: mouseXSpring,
          y: mouseYSpring,
        }}
      />
      <div className="relative z-10 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white",
              course.gradient
            )}
            style={{
              boxShadow: `0 0 20px ${getGlowColor(course.gradient)}`,
            }}
          >
            {course.icon}
          </div>
          <span className="text-xs text-gray-400 font-medium">{course.time}</span>
        </div>
        <h3 className="text-lg font-semibold leading-tight">{course.title}</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span className="uppercase tracking-wide">Progress</span>
            <span className="font-semibold text-gray-300">{course.progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={cn("h-full bg-gradient-to-r", course.gradient)}
              initial={{ width: 0 }}
              whileInView={{ width: `${course.progress}%` }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.3 + index * 0.05,
                type: "spring",
                stiffness: 100,
                damping: 15,
              }}
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export const LearningModules = () => {
  return (
    <GlassCard transition={{ delay: 0.1 }} glowColor="rgba(168, 85, 247, 0.3)">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold gradient-text">Learning Modules</h2>
        <span className="text-sm text-gray-400 font-medium">6 courses</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}
      </div>
    </GlassCard>
  );
};
