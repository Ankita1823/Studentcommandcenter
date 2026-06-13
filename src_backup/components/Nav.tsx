"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  BookOpen,
  TrendingUp,
  Calendar,
  Settings,
  Command,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: BookOpen, label: "Courses", active: false },
  { icon: TrendingUp, label: "Progress", active: false },
  { icon: Calendar, label: "Schedule", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export const Nav = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className="hidden md:flex flex-col border-r border-white/10 bg-white/5 backdrop-blur-xl h-screen sticky top-0">
      <div className="flex items-center justify-between p-6 border-b border-white/5">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="flex items-center gap-3 overflow-hidden"
            >
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <Command className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold tracking-tight">Command</span>
            </motion.div>
          )}
        </AnimatePresence>
        {isCollapsed && (
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
            <Command className="h-4 w-4 text-white" />
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-400" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-400" />
          )}
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, index) => (
          <NavItem
            key={index}
            icon={item.icon}
            label={item.label}
            active={item.active}
            collapsed={isCollapsed}
          />
        ))}
      </nav>
    </aside>
  );
};

function NavItem({
  icon: Icon,
  label,
  active,
  collapsed,
}: {
  icon: any;
  label: string;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <button
      className={cn(
        "group relative w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300",
        active
          ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white"
          : "text-gray-400 hover:bg-white/5 hover:text-white"
      )}
    >
      {active && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-gradient-to-b from-purple-400 to-cyan-400"
        />
      )}
      <Icon className="h-5 w-5" />
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="font-medium"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
