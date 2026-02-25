"use client";

import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IconPlus, IconUser, IconLink, IconWallet } from "@tabler/icons-react";
import data from "../data.json";
import { toast } from "sonner";

export default function TraineesPage() {
  const [trainees, setTrainees] = useState(data.trainees);
  const [trainers] = useState(data.trainers);
  const [newTrainee, setNewTrainee] = useState({
    name: "",
    email: "",
    fees: "",
    plan: "",
    joiningDate: new Date().toISOString().split("T")[0],
  });
  const [assignment, setAssignment] = useState({
    traineeId: "",
    trainerId: "",
    trainerFee: "",
  });

  const addTrainee = () => {
    const trainee = {
      id: `tr${trainees.length + 1}`,
      name: newTrainee.name,
      email: newTrainee.email,
      fees: Number(newTrainee.fees),
      plan: newTrainee.plan,
      status: "Pending",
      trainerId: "",
      joiningDate: newTrainee.joiningDate,
    };
    setTrainees([...trainees, trainee]);
    setNewTrainee({
      name: "",
      email: "",
      fees: "",
      plan: "",
      joiningDate: new Date().toISOString().split("T")[0],
    });
    toast.success("Trainee added successfully");
  };

  const assignTrainer = () => {
    const updatedTrainees = trainees.map((t) => {
      if (t.id === assignment.traineeId) {
        return { ...t, trainerId: assignment.trainerId };
      }
      return t;
    });
    setTrainees(updatedTrainees);
    toast.success(
      `Assigned to trainer with Rs. ${assignment.trainerFee} fixed fee`,
    );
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
                        onValueChange={(v) =>
                          setAssignment({ ...assignment, traineeId: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Trainee" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-zinc-100">
                          {trainees.map((t) => (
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
                        onValueChange={(v) =>
                          setAssignment({ ...assignment, trainerId: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Trainer" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-zinc-100">
                          {trainers.map((t) => (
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
                          value={assignment.trainerFee}
                          onChange={(e) =>
                            setAssignment({
                              ...assignment,
                              trainerFee: e.target.value,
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
                      onClick={assignTrainer}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Confirm Assignment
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
                        onChange={(e) =>
                          setNewTrainee({ ...newTrainee, name: e.target.value })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Email</Label>
                      <Input
                        value={newTrainee.email}
                        onChange={(e) =>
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
                        onChange={(e) =>
                          setNewTrainee({ ...newTrainee, fees: e.target.value })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Plan</Label>
                      <Select
                        onValueChange={(v) =>
                          setNewTrainee({ ...newTrainee, plan: v })
                        }
                      >
                        <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                          <SelectValue placeholder="Select Plan" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-zinc-700 text-white">
                          <SelectItem value="Weight Loss">
                            Weight Loss
                          </SelectItem>
                          <SelectItem value="Muscle Gain">
                            Muscle Gain
                          </SelectItem>
                          <SelectItem value="Bodybuilding">
                            Bodybuilding
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label className="text-right">Joining Date</Label>
                      <Input
                        type="date"
                        value={newTrainee.joiningDate}
                        onChange={(e) =>
                          setNewTrainee({
                            ...newTrainee,
                            joiningDate: e.target.value,
                          })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700 text-zinc-100"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      onClick={addTrainee}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Save Trainee
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden">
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
                {trainees.map((trainee) => (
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
                          <span className="text-zinc-100">{trainee.name}</span>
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
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                          trainee.status === "Paid"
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
