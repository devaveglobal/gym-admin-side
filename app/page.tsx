"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  IconArrowRight,
  IconBarbell,
  IconShieldLock,
  IconLayoutDashboard,
  IconDatabase,
} from "@tabler/icons-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white selection:bg-white selection:text-black">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[25%] -left-[10%] w-[70%] h-[70%] bg-zinc-900/40 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] -right-[5%] w-[50%] h-[50%] bg-zinc-800/20 rounded-full blur-[100px]" />
      </div>

      <header className="flex h-20 items-center justify-between px-6 md:px-12 border-b border-zinc-800/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-black">
            <IconBarbell className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter">
            FITOS{" "}
            <span className="text-zinc-500 font-medium italic text-sm">OS</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <Link href="#" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Enterprise
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-zinc-400 hover:text-white">
              Sign In
            </Button>
          </Link>
          <Link href="/login">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-20 pb-40">
        <div className="max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs font-semibold text-zinc-400 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            V2.0 is now live for Gym Owners
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-gradient-to-down from-white to-zinc-500 bg-clip-text text-transparent">
            Manage your Gym <br />
            like an Ecosystem.
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            The ultimate Operating System for modern gym owners. Manage
            trainers, track inventory, and automate finances in one unified
            interface.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/login">
              <Button
                size="lg"
                className="h-14 px-8 bg-primary text-primary-foreground text-lg hover:bg-primary/90 group"
              >
                Go to Dashboard{" "}
                <IconArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 border-zinc-800 bg-zinc-900/50 text-lg hover:bg-zinc-800"
            >
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mt-32">
          {[
            {
              title: "Unified Management",
              desc: "Trainers, trainees, and equipment all managed under one roof.",
              icon: IconLayoutDashboard,
            },
            {
              title: "Financial Intelligence",
              desc: "Automated trainer payouts and fee tracking with deep analytics.",
              icon: IconShieldLock,
            },
            {
              title: "Inventory Control",
              desc: "Real-time stock monitoring for supplements and gym gear.",
              icon: IconDatabase,
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm group hover:border-zinc-700 transition-all"
            >
              <div className="h-12 w-12 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-zinc-900 py-12 px-6 text-center text-zinc-600 text-sm">
        &copy; 2025 FITOS Gym OS. All rights reserved.
      </footer>
    </div>
  );
}
