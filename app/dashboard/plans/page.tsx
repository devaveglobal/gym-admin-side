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
import data from "../data.json";
import { toast } from "sonner";

export default function PlansPage() {
  const [plans, setPlans] = useState(data.plans);
  const [newPlan, setNewPlan] = useState({
    title: "",
    type: "Workout",
    goal: "",
    duration: "",
  });

  const addPlan = () => {
    const plan = {
      id: `p${plans.length + 1}`,
      ...newPlan,
    };
    setPlans([...plans, plan]);
    setNewPlan({ title: "", type: "Workout", goal: "", duration: "" });
    toast.success("New plan created");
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
                    <Label className="text-right">Title</Label>
                    <Input
                      value={newPlan.title}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, title: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Type</Label>
                    <Select
                      onValueChange={(v) => setNewPlan({ ...newPlan, type: v })}
                    >
                      <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                        <SelectValue placeholder="Workout" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                        <SelectItem value="Workout">Workout</SelectItem>
                        <SelectItem value="Diet">Diet</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Goal</Label>
                    <Input
                      value={newPlan.goal}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, goal: e.target.value })
                      }
                      placeholder="e.g. Fat Loss"
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Duration</Label>
                    <Input
                      value={newPlan.duration}
                      onChange={(e) =>
                        setNewPlan({ ...newPlan, duration: e.target.value })
                      }
                      placeholder="e.g. 12 Weeks"
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={addPlan} className="bg-white text-black">
                    Save Plan
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700 hover:shadow-2xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl border ${
                      plan.type === "Workout"
                        ? "bg-orange-500/10 border-orange-500/20 text-orange-400"
                        : "bg-lime-500/10 border-lime-500/20 text-lime-400"
                    }`}
                  >
                    {plan.type === "Workout" ? (
                      <IconBarbell className="h-6 w-6" />
                    ) : (
                      <IconSalad className="h-6 w-6" />
                    )}
                  </div>
                  <span className="text-zinc-500 text-xs font-mono">
                    #{plan.id}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {plan.title}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-zinc-400">
                    <IconTarget className="h-4 w-4 mr-2 text-zinc-600" />
                    <span>
                      Goal: <span className="text-zinc-200">{plan.goal}</span>
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-zinc-400">
                    <IconClock className="h-4 w-4 mr-2 text-zinc-600" />
                    <span>
                      Duration:{" "}
                      <span className="text-zinc-200">{plan.duration}</span>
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
