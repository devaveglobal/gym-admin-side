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
import { IconPackage, IconPlus, IconBox, IconTrash } from "@tabler/icons-react";
import data from "../data.json";
import { toast } from "sonner";

export default function InventoryPage() {
  const [items, setItems] = useState(data.inventory);
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    stock: "",
    price: "",
    unit: "",
  });

  const addItem = () => {
    const item = {
      id: `i${items.length + 1}`,
      ...newItem,
      stock: Number(newItem.stock),
      price: Number(newItem.price),
    };
    setItems([...items, item]);
    setNewItem({ name: "", category: "", stock: "", price: "", unit: "" });
    toast.success("Item added to inventory");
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
              Inventory
            </h1>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-white text-black hover:bg-zinc-200">
                  <IconPlus className="mr-2 h-4 w-4" /> Add Item
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                <DialogHeader>
                  <DialogTitle>Add Inventory Item</DialogTitle>
                  <DialogDescription className="text-zinc-400">
                    Track supplements, equipment, or other gym supplies.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Name</Label>
                    <Input
                      value={newItem.name}
                      onChange={(e) =>
                        setNewItem({ ...newItem, name: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Category</Label>
                    <Input
                      value={newItem.category}
                      onChange={(e) =>
                        setNewItem({ ...newItem, category: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Stock</Label>
                    <Input
                      type="number"
                      value={newItem.stock}
                      onChange={(e) =>
                        setNewItem({ ...newItem, stock: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label className="text-right">Price</Label>
                    <Input
                      type="number"
                      value={newItem.price}
                      onChange={(e) =>
                        setNewItem({ ...newItem, price: e.target.value })
                      }
                      className="col-span-3 bg-zinc-900 border-zinc-700"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={addItem} className="bg-white text-black">
                    Save Item
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-500/10 p-2 border border-blue-500/20">
                  <IconPackage className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">
                    Total Items
                  </p>
                  <h3 className="text-2xl font-bold text-white">
                    {items.length}
                  </h3>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-amber-500/10 p-2 border border-amber-500/20">
                  <IconBox className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-400">Low Stock</p>
                  <h3 className="text-2xl font-bold text-white">2</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm shadow-2xl overflow-hidden">
            <Table>
              <TableHeader className="bg-zinc-900/80">
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">Item</TableHead>
                  <TableHead className="text-zinc-400">Category</TableHead>
                  <TableHead className="text-zinc-400">Stock</TableHead>
                  <TableHead className="text-zinc-400">Price</TableHead>
                  <TableHead className="text-zinc-400 text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow
                    key={item.id}
                    className="border-zinc-800 hover:bg-zinc-800/30 transition-colors"
                  >
                    <TableCell className="font-medium text-zinc-100">
                      {item.name}
                    </TableCell>
                    <TableCell>
                      <span className="text-zinc-400 text-xs uppercase tracking-wider font-semibold">
                        {item.category}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-mono ${item.stock < 10 ? "text-rose-400" : "text-zinc-300"}`}
                      >
                        {item.stock} {item.unit}
                      </span>
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      Rs. {item.price}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-zinc-500 hover:text-rose-400"
                      >
                        <IconTrash className="h-4 w-4" />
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
