"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  IconCash,
  IconArrowUpRight,
  IconArrowDownLeft,
  IconReportMoney,
} from "@tabler/icons-react";

export default function FinancePage() {
  const { data: financeData, isLoading } = useQuery({
    queryKey: ["finance"],
    queryFn: () => api.get("/api/admin/finance"),
  });

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  const finance = financeData || {
    totalRevenue: 0,
    trainerFees: 0,
    netProfit: 0,
    transactions: [],
  };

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
        <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Finance & Revenue
          </h1>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <IconCash className="h-20 w-20" />
              </div>
              <p className="text-sm font-medium text-zinc-400">Total Revenue</p>
              <h3 className="text-3xl font-bold text-white mt-1">
                Rs. {finance.totalRevenue}
              </h3>
              <div className="mt-4 flex items-center text-primary text-xs font-semibold">
                <IconArrowUpRight className="h-4 w-4 mr-1" /> +12% from last
                month
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform text-rose-500">
                <IconArrowDownLeft className="h-20 w-20" />
              </div>
              <p className="text-sm font-medium text-zinc-400">Trainer Fees</p>
              <h3 className="text-3xl font-bold text-white mt-1">
                Rs. {finance.trainerFees}
              </h3>
              <div className="mt-4 flex items-center text-rose-400 text-xs font-semibold">
                <IconArrowDownLeft className="h-4 w-4 mr-1" /> Fixed Trainer
                Payouts
              </div>
            </div>

            <div className="rounded-xl border bg-zinc-900/50 p-6 backdrop-blur-sm relative overflow-hidden group border-primary/20 shadow-[0_0_20px_rgba(215,253,81,0.05)]">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform text-primary">
                <IconReportMoney className="h-20 w-20" />
              </div>
              <p className="text-sm font-medium text-zinc-400">Net Profit</p>
              <h3 className="text-3xl font-bold text-primary mt-1">
                Rs. {finance.netProfit}
              </h3>
              <div className="mt-4 flex items-center text-primary text-xs font-semibold">
                Keep it up! ✨
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden mt-4">
            <div className="p-6 border-b border-zinc-800">
              <h3 className="text-lg font-semibold text-white">
                Recent Transactions
              </h3>
            </div>
            <Table>
              <TableHeader className="bg-zinc-900/80">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">
                    Transaction ID
                  </TableHead>
                  <TableHead className="text-zinc-400">
                    User / Trainer
                  </TableHead>
                  <TableHead className="text-zinc-400">Type</TableHead>
                  <TableHead className="text-zinc-400">Amount</TableHead>
                  <TableHead className="text-zinc-400">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {finance.transactions.map((tx: any) => (
                  <TableRow
                    key={tx.id}
                    className="border-zinc-800 hover:bg-zinc-800/30 transition-colors"
                  >
                    <TableCell className="font-mono text-zinc-500 text-xs">
                      {tx.id}
                    </TableCell>
                    <TableCell className="text-zinc-100 font-medium">
                      {tx.user}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border ${
                          tx.type === "Fee"
                            ? "bg-primary/10 text-primary border-primary/20"
                            : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                        }`}
                      >
                        {tx.type}
                      </span>
                    </TableCell>
                    <TableCell
                      className={
                        tx.type === "Fee" ? "text-primary" : "text-rose-400"
                      }
                    >
                      {tx.type === "Fee" ? "+" : "-"} Rs. {tx.amount}
                    </TableCell>
                    <TableCell className="text-zinc-500 text-sm">
                      {tx.date}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
