"use client";

import { useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  FileEdit, 
  Trash, 
  Image as ImageIcon,
  ExternalLink,
  Loader2,
  Package,
  ArrowUpDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { deleteProduct } from "@/app/actions/admin";

interface ProductListClientProps {
  initialProducts: any[];
}

export default function ProductListClient({ initialProducts }: ProductListClientProps) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const filteredProducts = products.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus produk ini?")) return;
    
    setIsDeleting(id);
    const res = await deleteProduct(id);
    if (res.success) {
      setProducts(prev => prev.filter(p => p.id !== id));
    } else {
      alert("Gagal menghapus produk");
    }
    setIsDeleting(null);
  };

  const getStatusBadge = (status: string, stock: number) => {
    if (stock <= 0) return <Badge variant="destructive" className="bg-red-50 text-red-600 border-red-100 text-[10px] font-bold">OUT OF STOCK</Badge>;
    if (status === "DRAFT") return <Badge variant="secondary" className="bg-zinc-100 text-zinc-500 border-zinc-200 text-[10px] font-bold">DRAFT</Badge>;
    return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 text-[10px] font-bold shadow-none">ACTIVE</Badge>;
  };

  const formatIDR = (price: any) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(price));

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Inventory & Stock
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Kelola katalog produk, harga, dan ketersediaan stok Anda.
          </p>
        </div>
        <Link href="/admin/products/create" className={cn(buttonVariants(), "rounded-full px-6 h-11 text-xs font-bold bg-zinc-900 hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200")}>
          <Plus className="mr-2 h-4 w-4" /> Tambah Produk
        </Link>
      </div>

      <Card className="border-zinc-200 shadow-sm rounded-3xl overflow-hidden">
        <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <CardTitle className="text-lg font-bold tracking-tight">Daftar Produk</CardTitle>
              <CardDescription className="text-xs text-zinc-500">Total {products.length} Produk dalam Database</CardDescription>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                type="search"
                placeholder="Cari produk / SKU..."
                className="pl-12 h-10 rounded-xl border-zinc-200 bg-white text-sm focus:ring-zinc-900/5 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-zinc-50/30">
                <TableRow>
                  <TableHead className="w-[100px] text-xs font-bold text-zinc-500 py-5 px-8">Media</TableHead>
                  <TableHead className="text-xs font-bold text-zinc-500">Informasi Produk</TableHead>
                  <TableHead className="text-xs font-bold text-zinc-500">Kategori</TableHead>
                  <TableHead className="text-xs font-bold text-zinc-500">Status</TableHead>
                  <TableHead className="text-xs font-bold text-zinc-500">
                    <div className="flex items-center gap-2">Stok <ArrowUpDown size={10} /></div>
                  </TableHead>
                  <TableHead className="text-right text-xs font-bold text-zinc-500">Harga</TableHead>
                  <TableHead className="w-[100px] text-right pr-8"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((prod) => (
                    <TableRow key={prod.id} className="hover:bg-zinc-50/50 transition-colors group">
                      <TableCell className="px-8">
                        <div className="h-16 w-16 rounded-2xl bg-zinc-100 flex items-center justify-center border border-zinc-200 overflow-hidden relative shadow-sm grayscale group-hover:grayscale-0 transition-all duration-500">
                           {prod.images?.[0]?.url ? (
                             <img src={prod.images[0].url} alt="" className="absolute inset-0 h-full w-full object-cover" />
                           ) : (
                             <ImageIcon className="h-5 w-5 text-zinc-400" />
                           )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-sm text-zinc-900 leading-tight line-clamp-1">{prod.name}</span>
                          <span className="text-[11px] font-medium text-zinc-400">{prod.sku}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="rounded-full px-3 py-1 text-[10px] font-bold text-zinc-600 border-zinc-200 bg-zinc-50/50">
                          {prod.category?.name || "Tanpa Kategori"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(prod.status, prod.stock)}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className={cn(
                            "text-xs font-bold",
                            prod.stock <= 0 ? "text-red-600" : prod.stock < 5 ? "text-amber-500" : "text-zinc-900"
                          )}>
                            {prod.stock} Unit
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-bold text-sm tabular-nums text-zinc-900 pr-8">
                        {formatIDR(prod.price)}
                      </TableCell>
                      <TableCell className="pr-8 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "h-8 w-8 rounded-full")}>
                            <MoreHorizontal className="h-4 w-4" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-[180px] rounded-2xl p-2 border-zinc-200 shadow-2xl">
                             <DropdownMenuGroup>
                               <DropdownMenuLabel className="text-[11px] font-bold text-zinc-400 px-3 py-2">QUICK ACTIONS</DropdownMenuLabel>
                             </DropdownMenuGroup>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem className="p-0">
                               <Link href={`/admin/products/${prod.id}`} className="flex items-center w-full px-3 py-2 cursor-pointer">
                                 <FileEdit className="mr-3 h-4 w-4 text-zinc-900" /> <span className="text-sm font-medium">Edit Details</span>
                               </Link>
                             </DropdownMenuItem>
                             <DropdownMenuItem className="p-0">
                               <Link href={`/product/${prod.id}`} target="_blank" className="flex items-center w-full px-3 py-2 cursor-pointer">
                                 <ExternalLink className="mr-3 h-4 w-4 text-zinc-400" /> <span className="text-sm font-medium">Public View</span>
                               </Link>
                             </DropdownMenuItem>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem 
                               onClick={() => handleDelete(prod.id)}
                               disabled={isDeleting === prod.id}
                               className="cursor-pointer rounded-lg py-2 text-red-600 focus:text-red-700 focus:bg-red-50"
                             >
                               {isDeleting === prod.id ? (
                                 <Loader2 className="mr-3 h-4 w-4 animate-spin" />
                               ) : (
                                 <Trash className="mr-3 h-4 w-4" />
                               )}
                               <span className="text-sm font-medium">Hapus Produk</span>
                             </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-48 text-center bg-zinc-50/20">
                      <div className="flex flex-col items-center gap-3">
                         <Package className="h-10 w-10 text-zinc-200" />
                         <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Produk tidak ditemukan</p>
                         <Button variant="link" size="sm" onClick={() => setSearch("")} className="text-[10px] font-black uppercase tracking-widest text-zinc-900 underline">Reset Search</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}