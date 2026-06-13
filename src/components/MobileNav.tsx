"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, TrendingUp, Calendar, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: BookOpen, label: "Courses", href: "/courses" },
  { icon: TrendingUp, label: "Progress", href: "/progress" },
  { icon: Calendar, label: "Schedule", href: "/schedule" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export const MobileNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#020617]/95 backdrop-blur-3xl md:hidden">
      <div className="flex items-center justify-around py-4 px-2">
        {navItems.map((item, index) => (
          <Link href={item.href} key={index}>
            <button
              className={cn(
                "flex flex-col items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300",
                pathname === item.href
                  ? "text-purple-400 bg-white/5 shadow-lg"
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
              )}
            >
              <item.icon className="h-7 w-7" />
              <span className="text-xs font-semibold tracking-wide">{item.label}</span>
            </button>
          </Link>
        ))}
      </div>
    </nav>
  );
};
