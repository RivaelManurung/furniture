"use client";

import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Download, 
  MoreHorizontal, 
  Eye, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock,
  Package,
  Calendar,
  Search,
  Loader2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { updateOrderStatus } from "@/app/actions/admin";

interface OrderListClientProps {
  initialOrders: any[];
}

export function OrderListClient({ initialOrders }: OrderListClientProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filteredOrders = orders.filter(order => 
    order.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
    order.recipientName.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateStatus = async (id: string, status: any) => {
    setUpdatingId(id);
    const res = await updateOrderStatus(id, status);
    if (res.success) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    } else {
      alert("Failed to update status");
    }
    setUpdatingId(null);
  };

  const statusColors: any = {
    PENDING: "bg-zinc-100 text-zinc-600 border-zinc-200",
    PROCESSING: "bg-blue-50 text-blue-600 border-blue-100",
    SHIPPED: "bg-amber-50 text-amber-600 border-amber-100",
    DELIVERED: "bg-emerald-50 text-emerald-600 border-emerald-100",
    CANCELED: "bg-red-50 text-red-600 border-red-100",
  };

  const formatIDR = (price: any) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(price));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Cari No. Order / Nama Customer..." 
            className="pl-10 h-11"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline" className="h-11">
             <Calendar className="mr-2 h-4 w-4" /> Filter Tanggal
           </Button>
           <Button variant="outline" className="h-11 shadow-sm">
             <Download className="mr-2 h-4 w-4" /> Export CSV
           </Button>
        </div>
      </div>

      <Card className="border-zinc-200 shadow-sm rounded-3xl overflow-hidden">
        <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold tracking-tight">Order Logs</CardTitle>
              <CardDescription className="text-xs text-zinc-500">Total {filteredOrders.length} Pesanan Ditemukan</CardDescription>
            </div>
            {updatingId && <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50/30">
              <TableRow>
                <TableHead className="text-xs font-bold text-zinc-500 py-5 pl-8">Order #</TableHead>
                <TableHead className="text-xs font-bold text-zinc-500">Customer</TableHead>
                <TableHead className="text-xs font-bold text-zinc-500 text-center">Items</TableHead>
                <TableHead className="text-xs font-bold text-zinc-500">Total</TableHead>
                <TableHead className="text-xs font-bold text-zinc-500">Status</TableHead>
                <TableHead className="text-right text-xs font-bold text-zinc-500 pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-zinc-400 text-[10px] font-bold uppercase tracking-widest">Tidak ada pesanan masuk</TableCell>
                </TableRow>
              ) : (
                filteredOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-zinc-50/50 transition-colors group">
                    <TableCell className="py-4 font-bold text-sm text-zinc-900 pl-8">{order.orderNumber}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{order.recipientName}</span>
                        <span className="text-[11px] text-zinc-400 font-medium">{order.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline" className="rounded-full px-2 text-[10px] font-bold text-zinc-500">{order.items.length}</Badge>
                    </TableCell>
                    <TableCell className="font-bold text-sm tabular-nums">{formatIDR(order.total)}</TableCell>
                    <TableCell>
                      <Badge className={cn("rounded-full border px-3 py-1 text-[10px] font-bold shadow-none", statusColors[order.status])}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8 rounded-full")}>
                          <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[200px] rounded-2xl p-2 shadow-2xl border-zinc-200">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-[11px] font-bold text-zinc-400 px-3 py-2">UPDATE STATUS</DropdownMenuLabel>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "PROCESSING")} className="cursor-pointer rounded-lg py-2">
                            <Clock className="mr-3 h-4 w-4 text-zinc-900" /> <span className="text-sm font-medium">Proses Pesanan</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "SHIPPED")} className="cursor-pointer rounded-lg py-2">
                            <Package className="mr-3 h-4 w-4 text-zinc-900" /> <span className="text-sm font-medium">Input Resi / Kirim</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "DELIVERED")} className="cursor-pointer rounded-lg py-2">
                            <CheckCircle className="mr-3 h-4 w-4 text-zinc-900" /> <span className="text-sm font-medium">Selesai / Terkirim</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="cursor-pointer rounded-lg py-2">
                             <Eye className="mr-3 h-4 w-4 text-zinc-400" /> <span className="text-sm font-medium">Detail & Alamat</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "CANCELED")} className="cursor-pointer rounded-lg py-2 text-red-600 focus:text-red-600 focus:bg-red-50">
                            <XCircle className="mr-3 h-4 w-4" /> <span className="text-sm font-medium">Batalkan Order</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
