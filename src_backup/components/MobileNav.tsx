"use client";

import { Home, BookOpen, TrendingUp, Calendar, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: BookOpen, label: "Courses", active: false },
  { icon: TrendingUp, label: "Progress", active: false },
  { icon: Calendar, label: "Schedule", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export const MobileNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/80 backdrop-blur-2xl md:hidden">
      <div className="flex items-center justify-around py-3">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-colors",
              item.active
                ? "text-purple-400"
                : "text-gray-500 hover:text-gray-300"
            )}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
