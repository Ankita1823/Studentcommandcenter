"use client";

import { motion } from "framer-motion";
import { WelcomeCard } from "@/components/WelcomeCard";
import { LearningModules } from "@/components/LearningModules";
import { LearningActivity } from "@/components/LearningActivity";
import { GoalsCard } from "@/components/GoalsCard";
import { Nav } from "@/components/Nav";
import { MobileNav } from "@/components/MobileNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617]">
      <div className="flex">
        <Nav />

        <main className="flex-1 p-4 md:p-8 pb-28 md:pb-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-8">
                  <WelcomeCard />
                </div>
                <div className="md:col-span-4">
                  <GoalsCard />
                </div>
                <div className="md:col-span-12">
                  <LearningModules />
                </div>
                <div className="md:col-span-12">
                  <LearningActivity />
                </div>
              </div>
            </div>
          </motion.div>
        </main>
      </div>

      <MobileNav />
      <div className="grain-overlay pointer-events-none" />
    </div>
  );
}
