"use client";

import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconPlus,
  IconBarbell,
  IconSalad,
  IconClock,
  IconTarget,
} from "@tabler/icons-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function PlansPage() {
  const queryClient = useQueryClient();
  const [newPlan, setNewPlan] = useState({
    planName: "",
    planType: "basic",
    fees: "",
    duration: "",
  });

  const { data: plansData, isLoading: plansLoading } = useQuery({
    queryKey: ["plans"],
    queryFn: () => api.get("/api/admin/plans"),
  });

  const addPlanMutation = useMutation({
    mutationFn: (data: any) => api.post("/api/admin/plans", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plans"] });
      toast.success("New plan created");
      setNewPlan({ planName: "", planType: "basic", fees: "", duration: "" });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create plan");
    },
  });

  const plans = plansData?.data || [];
  const loading = plansLoading;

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
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Training & Diet Plans
            </h1>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black hover:bg-zinc-200">
                  <IconPlus className="mr-2 h-4 w-4" /> Create Plan
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                <DialogHeader>
                  <DialogTitle>Create New Plan</DialogTitle>
                  <DialogDescription className="text-zinc-400">
                    Design a specialized workout or diet routine.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Name</Label>
                    <Input
                      value={newPlan.planName}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, planName: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Type</Label>
                    <Select
                      value={newPlan.planType}
                      onValueChange={(v) => setNewPlan({ ...newPlan, planType: v })}
                    >
                      <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                        <SelectValue placeholder="basic" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-100">
                        <SelectItem value="basic">Basic</SelectItem>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Fees</Label>
                    <Input
                      type="number"
                      value={newPlan.fees}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, fees: e.target.value })
                      }
                      placeholder="e.g. 500"
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Duration (Days)</Label>
                    <Input
                      type="number"
                      value={newPlan.duration}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, duration: e.target.value })
                      }
                      placeholder="e.g. 30"
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    onClick={() => addPlanMutation.mutate({
                      ...newPlan,
                      fees: Number(newPlan.fees),
                      duration: Number(newPlan.duration)
                    })}
                    className="bg-white text-black"
                    disabled={addPlanMutation.isPending}
                  >
                    {addPlanMutation.isPending ? "Saving..." : "Save Plan"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan: any) => (
              <div
                key={plan._id}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700 hover:shadow-2xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl border ${plan.planType === "premium"
                      ? "bg-orange-500/10 border-orange-500/20 text-orange-400"
                      : "bg-lime-500/10 border-lime-500/20 text-lime-400"
                      }`}
                  >
                    {plan.planType === "premium" ? (
                      <IconBarbell className="h-6 w-6" />
                    ) : (
                      <IconSalad className="h-6 w-6" />
                    )}
                  </div>
                  <span className="text-zinc-500 text-xs font-mono">
                    #{plan._id}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {plan.planName}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-zinc-400">
                    <IconTarget className="h-4 w-4 mr-2 text-zinc-600" />
                    <span>
                      Fees: <span className="text-zinc-200">Rs. {plan.fees}</span>
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-zinc-400">
                    <IconClock className="h-4 w-4 mr-2 text-zinc-600" />
                    <span>
                      Duration:{" "}
                      <span className="text-zinc-200">{plan.duration} Days</span>
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex gap-2 pt-6 border-t border-zinc-800">
                  <Button
                    variant="outline"
                    className="w-full border-zinc-800 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  >
                    Edit Plan
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
