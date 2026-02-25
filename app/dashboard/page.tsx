"use client";

import Link from "next/link";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  IconUsers,
  IconBarbell,
  IconDatabase,
  IconReportMoney,
  IconUserCheck,
  IconArrowUpRight,
  IconWallet,
} from "@tabler/icons-react";
import data from "./data.json";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Trainees",
      value: data.trainees.length,
      icon: IconUsers,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      trend: "+12% this month",
      url: "/dashboard/trainees",
    },
    {
      title: "Active Trainers",
      value: data.trainers.length,
      icon: IconUserCheck,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      trend: "All active",
      url: "/dashboard/trainers",
    },
    {
      title: "Low Stock Items",
      value: data.inventory.filter((i) => i.stock < 15).length,
      icon: IconDatabase,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      trend: "Needs attention",
      url: "/dashboard/inventory",
    },
    {
      title: "Net Revenue",
      value: `Rs. ${data.finance.totalRevenue}`,
      icon: IconReportMoney,
      color: "text-rose-400",
      bg: "bg-rose-400/10",
      trend: "+8.4% growth",
      url: "/dashboard/finance",
    },
    {
      title: "Pending Fees",
      value: data.trainees.filter((t) => {
        const joinDate = new Date(t.joiningDate);
        const now = new Date();
        const diffDays = Math.ceil(
          Math.abs(now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24),
        );
        return diffDays >= 30 || t.status === "Pending";
      }).length,
      icon: IconWallet,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      trend: "Immediate action",
      url: "/dashboard/fees/pending",
    },
  ];

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-8">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Gym Overview
            </h1>
            <p className="text-zinc-400">
              Welcome back, Owner. Here's what's happening today.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Link key={i} href={stat.url}>
                <Card className="border-zinc-800 bg-zinc-900/50 backdrop-blur-sm overflow-hidden relative group hover:border-zinc-700 transition-all cursor-pointer">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <stat.icon size={80} />
                  </div>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-zinc-400">
                      {stat.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      {stat.value}
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 flex items-center">
                      <IconArrowUpRight className="h-3 w-3 mr-1 text-primary" />
                      {stat.trend}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-7">
            <Card className="md:col-span-4 border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Revenue Analytics</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ChartAreaInteractive />
              </CardContent>
            </Card>

            <Card className="md:col-span-3 border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Recent Trainees</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {data.trainees.slice(0, 5).map((trainee) => (
                    <div
                      key={trainee.id}
                      className="flex items-center gap-4 group"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 group-hover:bg-zinc-700 transition-colors">
                        <IconUsers className="h-5 w-5" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="text-sm font-medium text-white leading-none">
                          {trainee.name}
                        </p>
                        <p className="text-xs text-zinc-500">{trainee.plan}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-white">
                          Rs. {trainee.fees}
                        </p>
                        <p
                          className={`text-[10px] uppercase tracking-wider font-bold ${trainee.status === "Paid" ? "text-emerald-500" : "text-amber-500"}`}
                        >
                          {trainee.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
