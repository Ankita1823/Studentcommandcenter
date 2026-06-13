"use client";

import { motion, MotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
}

export const GlassCard = ({
  children,
  className,
  gradient,
  ...props
}: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 0 40px rgba(168, 85, 247, 0.3)",
        y: -4,
      }}
      {...props}
    >
      {gradient && (
        <div
          className={cn("absolute inset-0 opacity-50", gradient)}
          style={{
            background: gradient,
          }}
        />
      )}
      <div className="relative z-10 p-6">{children}</div>
    </motion.div>
  );
};
