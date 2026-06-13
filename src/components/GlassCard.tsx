"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
  glowColor?: string;
}

export const GlassCard = ({
  children,
  className,
  gradient,
  glowColor = "rgba(168, 85, 247, 0.4)",
  ...props
}: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/15 bg-white/8 backdrop-blur-2xl",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      whileHover={{
        scale: 1.025,
        y: -6,
      }}
      {...props}
    >
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `0 0 60px ${glowColor}, inset 0 0 30px rgba(255,255,255,0.05)`,
        }}
      />
      {gradient && (
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background: gradient,
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
      <div className="relative z-10 p-6">{children}</div>
    </motion.div>
  );
};
