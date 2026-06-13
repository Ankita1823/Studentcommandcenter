"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: BookOpen, label: "Courses", href: "/courses" },
  { icon: TrendingUp, label: "Progress", href: "/progress" },
  { icon: Calendar, label: "Schedule", href: "/schedule" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const Nav = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col border-r border-white/10 bg-white/5 backdrop-blur-2xl h-screen sticky top-0">
      <div className="flex items-center justify-between p-6 border-b border-white/5">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <Link href="/" className="flex items-center gap-3 overflow-hidden">
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Command className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-lg tracking-tight">Command</span>
              </motion.div>
            </Link>
          )}
        </AnimatePresence>
        {isCollapsed && (
          <Link href="/" className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Command className="h-5 w-5 text-white" />
          </Link>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-xl hover:bg-white/10 transition-all"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-400" />
          )}
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-3">
        {navItems.map((item, index) => (
          <NavItem
            key={index}
            icon={item.icon}
            label={item.label}
            href={item.href}
            active={pathname === item.href}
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
  href,
  active,
  collapsed,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link href={href}>
      <button
        className={cn(
          "group relative w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300",
          active
            ? "bg-gradient-to-r from-purple-500/25 to-cyan-500/25 text-white"
            : "text-gray-400 hover:bg-white/5 hover:text-white"
        )}
        style={active ? { boxShadow: "0 0 20px rgba(168,85,247,0.2), 0 0 40px rgba(34,211,238,0.1)" } : {}}
      >
        {active && (
          <motion.div
            layoutId="nav-indicator"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-9 rounded-full bg-gradient-to-b from-purple-400 to-cyan-400"
            style={{ boxShadow: "0 0 15px rgba(168,85,247,0.7)" }}
          />
        )}
        <Icon className="h-6 w-6" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-semibold"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </Link>
  );
}
