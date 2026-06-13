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
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    id: "2",
    title: "Machine Learning Fundamentals",
    progress: 40,
    time: "5h 15m left",
    icon: <Brain className="h-5 w-5" />,
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    id: "3",
    title: "Three.js & WebGL",
    progress: 60,
    time: "3h 00m left",
    icon: <Layers className="h-5 w-5" />,
    gradient: "from-pink-600 to-rose-600",
  },
  {
    id: "4",
    title: "System Design",
    progress: 25,
    time: "8h 45m left",
    icon: <Zap className="h-5 w-5" />,
    gradient: "from-orange-600 to-red-600",
  },
  {
    id: "5",
    title: "Web3 & Solidity",
    progress: 50,
    time: "4h 20m left",
    icon: <Globe className="h-5 w-5" />,
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: "6",
    title: "Rust for Beginners",
    progress: 10,
    time: "12h 00m left",
    icon: <Terminal className="h-5 w-5" />,
    gradient: "from-amber-600 to-yellow-600",
  },
];

const CourseCard = ({ course, index }: { course: Course; index: number }) => {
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
      key={course.id}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md p-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.05,
      }}
      whileHover={{
        y: -4,
        borderColor: "rgba(255,255,255,0.2)",
        boxShadow: "0 0 30px rgba(168, 85, 247, 0.2)",
      }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-16 opacity-20"
        style={{
          background: `radial-gradient(300px circle at var(--mouse-x) var(--mouse-y), rgba(168, 85, 247, 0.3), transparent 40%)`,
          x: mouseXSpring,
          y: mouseYSpring,
        }}
      />
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <div className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white",
            course.gradient
          )}>
            {course.icon}
          </div>
          <span className="text-xs text-gray-400">{course.time}</span>
        </div>
        <h3 className="font-medium leading-tight">{course.title}</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className={cn("h-full bg-gradient-to-r", course.gradient)}
              initial={{ width: 0 }}
              whileInView={{ width: `${course.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + index * 0.05, type: "spring" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const LearningModules = () => {
  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
      whileHover={{ y: -2 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Learning Modules</h2>
        <span className="text-xs text-gray-400">6 courses</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {courses.map((course, index) => (
          <CourseCard key={course.id} course={course} index={index} />
        ))}
      </div>
    </motion.div>
  );
};
