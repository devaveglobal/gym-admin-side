"use client";

import { useState, useEffect } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IconUser, IconAlertCircle, IconCheck } from "@tabler/icons-react";
import data from "../../data.json";
import { toast } from "sonner";

interface Trainee {
  id: string;
  name: string;
  email: string;
  trainerId: string;
  fees: number;
  status: string;
  plan: string;
  joiningDate: string;
}

export default function PendingFeesPage() {
  const [trainees, setTrainees] = useState<Trainee[]>(data.trainees);

  const checkStatus = (joiningDate: string, currentStatus: string) => {
    const joinDate = new Date(joiningDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - joinDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // If it's been more than 30 days and status is still "Paid" from last month,
    // or if it's already "Pending"
    return diffDays >= 30 || currentStatus === "Pending";
  };

  const pendingTrainees = trainees.filter((t: Trainee) =>
    checkStatus(t.joiningDate, t.status),
  );

  const markAsPaid = (id: string) => {
    const updatedTrainees = trainees.map((t: Trainee) => {
      if (t.id === id) {
        // Reset joining date to today to start next month cycle
        return {
          ...t,
          status: "Paid",
          joiningDate: new Date().toISOString().split("T")[0],
        };
      }
      return t;
    });
    setTrainees(updatedTrainees);
    toast.success("Payment recorded successfully");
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
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
              Pending Fees{" "}
              <span className="text-sm font-normal text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full">
                {pendingTrainees.length} Active
              </span>
            </h1>
            <p className="text-zinc-400">
              Trainees who have completed their month and are due for payment.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden">
            <Table>
              <TableHeader className="bg-zinc-900/80">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Trainee</TableHead>
                  <TableHead className="text-zinc-400">Joining Date</TableHead>
                  <TableHead className="text-zinc-400">Days Active</TableHead>
                  <TableHead className="text-zinc-400">Amount Due</TableHead>
                  <TableHead className="text-zinc-400 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingTrainees.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center py-10 text-zinc-500"
                    >
                      No pending fees found.
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingTrainees.map((trainee) => {
                    const diffDays = Math.ceil(
                      Math.abs(
                        new Date().getTime() -
                          new Date(trainee.joiningDate).getTime(),
                      ) /
                        (1000 * 60 * 60 * 24),
                    );
                    return (
                      <TableRow
                        key={trainee.id}
                        className="border-zinc-800 hover:bg-zinc-800/30 transition-colors"
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700">
                              <IconUser className="h-5 w-5 text-zinc-400" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-zinc-100">
                                {trainee.name}
                              </span>
                              <span className="text-xs text-zinc-500">
                                {trainee.email}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {trainee.joiningDate}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center gap-1.5 ${diffDays >= 30 ? "text-rose-400" : "text-amber-400"}`}
                          >
                            <IconAlertCircle className="h-4 w-4" />
                            {diffDays} days
                          </span>
                        </TableCell>
                        <TableCell className="text-white font-bold text-lg">
                          Rs. {trainee.fees}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            onClick={() => markAsPaid(trainee.id)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                          >
                            <IconCheck className="h-4 w-4" /> Mark Paid
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
