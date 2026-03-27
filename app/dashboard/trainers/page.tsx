"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useState } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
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
import { IconPlus, IconUser } from "@tabler/icons-react";

export default function TrainersPage() {
  const queryClient = useQueryClient();
  const [newTrainer, setNewTrainer] = useState({
    name: "",
    email: "",
    specialty: "",
    fees: "",
    experience: 5,
    level: "intermediate",
    availability: [{ day: "Monday", from: "09:00", to: "17:00" }],
  });

  const { data: trainersData, isLoading: trainersLoading } = useQuery({
    queryKey: ["trainers"],
    queryFn: () => api.get("/api/admin/trainers"),
    select: (data: any) =>
      data.data.map((t: any) => ({
        id: t._id,
        name: t.name,
        email: t.userId?.email,
        specialization: t.specialty,
        fixedPrice: t.fees,
        traineesCount: 0,
      })),
  });

  const addTrainerMutation = useMutation({
    mutationFn: (data: any) => api.post("/api/admin/create-trainer", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
      toast.success("Trainer added successfully");
      setNewTrainer({
        name: "",
        email: "",
        specialty: "",
        fees: "",
        experience: 5,
        level: "intermediate",
        availability: [{ day: "Monday", from: "09:00", to: "17:00" }],
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add trainer");
    },
  });

  const trainers = trainersData || [];
  const loading = trainersLoading;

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
            <h1 className="text-3xl font-bold tracking-tight">Trainers</h1>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <IconPlus className="mr-2 h-4 w-4" /> Add Trainer
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                <DialogHeader>
                  <DialogTitle>Add New Trainer</DialogTitle>
                  <DialogDescription className="text-zinc-400">
                    Register a new trainer to your gym ecosystem.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={newTrainer.name}
                      onChange={(e) =>
                        setNewTrainer({ ...newTrainer, name: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">
                      Email
                    </Label>
                    <Input
                      id="email"
                      value={newTrainer.email}
                      onChange={(e) =>
                        setNewTrainer({ ...newTrainer, email: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="specialty" className="text-right">
                      Specialty
                    </Label>
                    <Input
                      id="specialty"
                      placeholder="e.g. Bodybuilding, Yoga"
                      value={newTrainer.specialty}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNewTrainer({
                          ...newTrainer,
                          specialty: e.target.value,
                        })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label
                        htmlFor="fees"
                        className="text-right whitespace-nowrap"
                      >
                        Fees
                      </Label>
                      <Input
                        id="fees"
                        type="number"
                        placeholder="e.g. 50"
                        value={newTrainer.fees}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          setNewTrainer({
                            ...newTrainer,
                            fees: e.target.value,
                          })
                        }
                        className="col-span-3 bg-zinc-900 border-zinc-700"
                      />
                    </div>
                    <p className="text-[10px] text-zinc-500 text-right pr-2 italic">
                      * Gym fees not included in this amount
                    </p>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="experience" className="text-right">
                      Experience
                    </Label>
                    <Input
                      id="experience"
                      type="number"
                      value={newTrainer.experience}
                      onChange={(e) =>
                        setNewTrainer({ ...newTrainer, experience: Number(e.target.value) })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="level" className="text-right">
                      Level
                    </Label>
                    <Select
                      value={newTrainer.level}
                      onValueChange={(v) => setNewTrainer({ ...newTrainer, level: v })}
                    >
                      <SelectTrigger className="col-span-3 bg-zinc-900 border-zinc-700">
                        <SelectValue placeholder="Select Level" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-100">
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                        <SelectItem value="expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-start gap-4">
                    <Label className="text-right pt-2">Availability</Label>
                    <div className="col-span-3 space-y-2">
                      {newTrainer.availability.map((avail, index) => (
                        <div key={index} className="grid grid-cols-3 gap-2 relative group">
                          <Select
                            value={avail.day}
                            onValueChange={(v) => {
                              const newAvail = [...newTrainer.availability];
                              newAvail[index] = { ...newAvail[index], day: v };
                              setNewTrainer({ ...newTrainer, availability: newAvail });
                            }}
                          >
                            <SelectTrigger className="bg-zinc-900 border-zinc-700 text-[10px] h-8">
                              <SelectValue placeholder="Day" />
                            </SelectTrigger>
                            <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-100">
                              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => (
                                <SelectItem key={d} value={d}>{d}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Input
                            type="time"
                            value={avail.from}
                            onChange={(e) => {
                              const newAvail = [...newTrainer.availability];
                              newAvail[index] = { ...newAvail[index], from: e.target.value };
                              setNewTrainer({ ...newTrainer, availability: newAvail });
                            }}
                            className="bg-zinc-900 border-zinc-700 text-xs [color-scheme:dark]"
                          />
                          <div className="flex gap-2">
                            <Input
                              type="time"
                              value={avail.to}
                              onChange={(e) => {
                                const newAvail = [...newTrainer.availability];
                                newAvail[index] = { ...newAvail[index], to: e.target.value };
                                setNewTrainer({ ...newTrainer, availability: newAvail });
                              }}
                              className="bg-zinc-900 border-zinc-700 text-xs flex-1 [color-scheme:dark]"
                            />
                            {newTrainer.availability.length > 1 && (
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  const newAvail = newTrainer.availability.filter((_, i) => i !== index);
                                  setNewTrainer({ ...newTrainer, availability: newAvail });
                                }}
                                className="h-8 w-8 text-zinc-500 hover:text-rose-400"
                              >
                                <IconPlus className="h-3 w-3 rotate-45" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setNewTrainer({
                          ...newTrainer,
                          availability: [...newTrainer.availability, { day: "", from: "", to: "" }]
                        })}
                        className="w-full border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white h-7 text-[10px]"
                      >
                        <IconPlus className="mr-1 h-3 w-3" /> Add Slot
                      </Button>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    onClick={() => addTrainerMutation.mutate({
                      ...newTrainer,
                      fees: Number(newTrainer.fees),
                    })}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={addTrainerMutation.isPending}
                  >
                    {addTrainerMutation.isPending ? "Saving..." : "Save Trainer"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden">
            <Table>
              <TableHeader className="bg-zinc-900/80">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Trainer</TableHead>
                  <TableHead className="text-zinc-400">
                    Specialty
                  </TableHead>
                  <TableHead className="text-zinc-400">Trainees</TableHead>
                  <TableHead className="text-zinc-400">Fees</TableHead>
                  <TableHead className="text-zinc-400 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trainers.map((trainer: any) => (
                  <TableRow
                    key={trainer.id}
                    className="border-zinc-800 hover:bg-zinc-800/30 transition-colors group"
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700">
                          <IconUser className="h-5 w-5 text-zinc-400" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-zinc-100">{trainer.name}</span>
                          <span className="text-xs text-zinc-500">
                            {trainer.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400 border border-blue-500/20">
                        {trainer.specialization}
                      </span>
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      Rs. {trainer.fixedPrice}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                      >
                        Edit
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
