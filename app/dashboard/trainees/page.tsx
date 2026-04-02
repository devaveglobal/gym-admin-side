"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useState } from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconPlus, IconUser, IconLink } from "@tabler/icons-react";

export default function TraineesPage() {
  const queryClient = useQueryClient();
  const [newTrainee, setNewTrainee] = useState({
    name: "",
    email: "",
    fees: "",
    planId: "",
  });
  const [assignment, setAssignment] = useState({
    traineeId: "",
    trainerId: "",
    trainerFees: "",
  });

  const { data: traineesData, isLoading: traineesLoading } = useQuery({
    queryKey: ["trainees"],
    queryFn: () => api.get("/api/admin/trainees"),
    select: (data: any) =>
      data.data.map((t: any) => ({
        id: t._id,
        name: t.userId?.name || "Member",
        email: t.userId?.email,
        fees: t.fees,
        plan: t.planId?.title || "N/A",
        status: t.status === "active" ? "Paid" : "Pending",
        trainerId: t.trainerId?._id || "",
        joiningDate: t.joiningDate,
      })),
  });

  const { data: trainersData } = useQuery({
    queryKey: ["trainers"],
    queryFn: () => api.get("/api/admin/trainers"),
    select: (data: any) => data.data.map((t: any) => ({ id: t._id, name: t.name })),
  });

  const { data: plansData } = useQuery({
    queryKey: ["plans"],
    queryFn: () => api.get("/api/admin/plans"),
  });

  const addTraineeMutation = useMutation({
    mutationFn: (data: any) => api.post("/api/admin/create-trainee", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainees"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
      toast.success("Trainee added successfully");
      setNewTrainee({
        name: "",
        email: "",
        fees: "",
        planId: "",
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add trainee");
    },
  });

  const assignTrainerMutation = useMutation({
    mutationFn: (data: any) => api.put(`/api/admin/assign-trainer`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainees"] });
      toast.success("Trainer assigned successfully");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to assign trainer");
    },
  });

  const trainees = traineesData || [];
  const trainers = trainersData || [];
  const plans = plansData?.data || [];
  const loading = traineesLoading;
console.log(trainers)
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
              Trainees
            </h1>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                  >
                    <IconLink className="mr-2 h-4 w-4" /> Assign Trainer
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                  <DialogHeader>
                    <DialogTitle>Assign Trainer</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                      Connect a trainee with a professional trainer and set
                      their fixed fee.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Trainee</Label>
                      <Select
                        onValueChange={(v: string) =>
                          setAssignment({ ...assignment, traineeId: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Trainee" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-zinc-100">
                          {trainees.map((t: any) => (
                            <SelectItem key={t.id} value={t.id}>
                              {t.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Trainer</Label>
                      <Select
                        onValueChange={(v: string) =>
                          setAssignment({ ...assignment, trainerId: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Trainer" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-zinc-100">
                          {trainers.map((t: any) => (
                            <SelectItem key={t.id} value={t.id}>
                              {t.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right whitespace-nowrap">
                          Trainer Fee
                        </Label>
                        <Input
                          type="number"
                          placeholder="1500"
                          value={assignment.trainerFees}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setAssignment({
                              ...assignment,
                              trainerFees: e.target.value,
                            })
                          }
                          className="col-span-3 bg-zinc-900 border-zinc-700"
                        />
                      </div>
                      <p className="text-[10px] text-zinc-500 text-right pr-2 italic">
                        * Gym fees is not included in this amount
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      onClick={() => assignTrainerMutation.mutate({ ...assignment, trainerFees: Number(assignment.trainerFees) })}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={assignTrainerMutation.isPending}
                    >
                      {assignTrainerMutation.isPending ? "Assigning..." : "Confirm Assignment"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <IconPlus className="mr-2 h-4 w-4" /> Add Trainee
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                  <DialogHeader>
                    <DialogTitle>Add New Trainee</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                      Register a new member to the gym.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Name</Label>
                      <Input
                        value={newTrainee.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setNewTrainee({ ...newTrainee, name: e.target.value })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Email</Label>
                      <Input
                        value={newTrainee.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setNewTrainee({
                            ...newTrainee,
                            email: e.target.value,
                          })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Fees</Label>
                      <Input
                        type="number"
                        value={newTrainee.fees}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setNewTrainee({ ...newTrainee, fees: e.target.value })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Plan</Label>
                      <Select
                        onValueChange={(v: string) =>
                          setNewTrainee({ ...newTrainee, planId: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Plan" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                          {(plans||[])?.map((plan: any) => (
                            <SelectItem key={plan._id} value={plan._id}>
                              {plan.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      onClick={() => addTraineeMutation.mutate({
                        ...newTrainee,
                        fees: Number(newTrainee.fees)
                      })}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      disabled={addTraineeMutation.isPending}
                    >
                      {addTraineeMutation.isPending ? "Saving..." : "Save Trainee"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden relative min-h-[400px]">
            {loading && (
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-10">
                <span className="text-zinc-400">Loading trainees...</span>
              </div>
            )}
            <Table>
              <TableHeader className="bg-zinc-900/80">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Trainee</TableHead>
                  <TableHead className="text-zinc-400">Plan</TableHead>
                  <TableHead className="text-zinc-400">Trainer</TableHead>
                  <TableHead className="text-zinc-400">Fees</TableHead>
                  <TableHead className="text-zinc-400">Status</TableHead>
                  <TableHead className="text-zinc-400 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trainees.map((trainee:any) => (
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
                          <span className="text-zinc-100">{trainee?.userId?.name}</span>
                          <span className="text-xs text-zinc-500">
                            {trainee.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-zinc-300">{trainee.plan}</span>
                    </TableCell>
                    <TableCell>
                      {trainee.trainerId ? (
                        <span className="text-zinc-300">
                          {
                            trainers.find((t) => t.id === trainee.trainerId)
                              ?.name
                          }
                        </span>
                      ) : (
                        <span className="italic text-sm text-amber-500/80">
                          Unassigned
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      Rs. {trainee.fees}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${trainee.status === "Paid"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          }`}
                      >
                        {trainee.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                      >
                        View
                      </Button>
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
