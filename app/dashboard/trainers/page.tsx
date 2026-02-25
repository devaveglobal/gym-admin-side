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
  IconPlus,
  IconUser,
  IconMail,
  IconChartLine,
} from "@tabler/icons-react";
import data from "../data.json";

export default function TrainersPage() {
  const [trainers, setTrainers] = useState(data.trainers);
  const [newTrainer, setNewTrainer] = useState({
    name: "",
    email: "",
    specialization: "",
    fixedPrice: "",
    joiningDate: new Date().toISOString().split("T")[0],
  });

  const addTrainer = () => {
    const trainer = {
      id: `t${trainers.length + 1}`,
      name: newTrainer.name,
      email: newTrainer.email,
      specialization: newTrainer.specialization,
      fixedPrice: Number(newTrainer.fixedPrice),
      joiningDate: newTrainer.joiningDate,
      traineesCount: 0,
    };
    setTrainers([...trainers, trainer]);
    setNewTrainer({
      name: "",
      email: "",
      specialization: "",
      fixedPrice: "",
      joiningDate: new Date().toISOString().split("T")[0],
    });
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
                    <Label htmlFor="specialization" className="text-right">
                      Specialization
                    </Label>
                    <Input
                      id="specialization"
                      value={newTrainer.specialization}
                      onChange={(e) =>
                        setNewTrainer({
                          ...newTrainer,
                          specialization: e.target.value,
                        })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid gap-2">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label
                        htmlFor="fixedPrice"
                        className="text-right whitespace-nowrap"
                      >
                        Fixed Fee
                      </Label>
                      <Input
                        id="fixedPrice"
                        type="number"
                        placeholder="e.g. 1500"
                        value={newTrainer.fixedPrice}
                        onChange={(e) =>
                          setNewTrainer({
                            ...newTrainer,
                            fixedPrice: e.target.value,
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
                    <Label htmlFor="joiningDate" className="text-right">
                      Joining Date
                    </Label>
                    <Input
                      id="joiningDate"
                      type="date"
                      value={newTrainer.joiningDate}
                      onChange={(e) =>
                        setNewTrainer({
                          ...newTrainer,
                          joiningDate: e.target.value,
                        })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700 text-zinc-100"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    onClick={addTrainer}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Save Trainer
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
                    Specialization
                  </TableHead>
                  <TableHead className="text-zinc-400">Trainees</TableHead>
                  <TableHead className="text-zinc-400">Fixed Fee</TableHead>
                  <TableHead className="text-zinc-400 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trainers.map((trainer) => (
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
                      {trainer.traineesCount}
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
