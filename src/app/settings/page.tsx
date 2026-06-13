"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { MobileNav } from "@/components/MobileNav";
import { PageHeader } from "@/components/PageHeader";
import { GlassCard } from "@/components/GlassCard";
import { Bell, User, Lock, Moon, Sun, HelpCircle } from "lucide-react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="flex">
        <Nav />
        <main className="flex-1 p-4 md:p-8 pb-28 md:pb-8">
          <div className="mx-auto max-w-2xl">
            <PageHeader
              title="Settings"
              description="Manage your preferences and account settings"
            />
            <div className="space-y-6">
              <GlassCard>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-lg">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Profile</h3>
                      <p className="text-sm text-gray-400">Update your personal information</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
              <GlassCard>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                        <Bell className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Notifications</h3>
                        <p className="text-sm text-gray-400">Receive learning reminders</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications(!notifications)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        notifications ? "bg-gradient-to-r from-purple-500 to-cyan-500" : "bg-white/10"
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                        animate={{ x: notifications ? 24 : 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg">
                        {darkMode ? <Moon className="h-6 w-6 text-white" /> : <Sun className="h-6 w-6 text-white" />}
                      </div>
                      <div>
                        <h3 className="font-semibold">Dark Mode</h3>
                        <p className="text-sm text-gray-400">Toggle dark theme</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        darkMode ? "bg-gradient-to-r from-purple-500 to-cyan-500" : "bg-white/10"
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                        animate={{ x: darkMode ? 24 : 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    </button>
                  </div>
                </div>
              </GlassCard>
              <GlassCard>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg">
                      <HelpCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Help & Support</h3>
                      <p className="text-sm text-gray-400">Get help and learn more</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
              <GlassCard>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-rose-500 shadow-lg">
                      <Lock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Privacy & Security</h3>
                      <p className="text-sm text-gray-400">Manage your data and security settings</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
