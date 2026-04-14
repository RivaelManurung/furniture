"use client";

import { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteCategory } from "@/app/actions/admin";
import Link from "next/link";
import { Trash, FileEdit, Loader2, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CategoryListClientProps {
  initialCategories: any[];
}

export default function CategoryListClient({ initialCategories }: CategoryListClientProps) {
  const [categories, setCategories] = useState(initialCategories);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus kategori ini? Data produk di dalamnya mungkin terpengaruh.")) return;
    
    setIsDeleting(id);
    const res = await deleteCategory(id);
    if (res.success) {
      setCategories(prev => prev.filter(c => c.id !== id));
    } else {
      alert(res.error || "Gagal menghapus kategori. Pastikan kategori tidak sedang digunakan oleh produk.");
    }
    setIsDeleting(null);
  };

  return (
    <Table>
      <TableHeader className="bg-zinc-50/30">
        <TableRow>
          <TableHead className="text-xs font-bold text-zinc-500 py-5 pl-8">NAMA KATEGORI</TableHead>
          <TableHead className="text-xs font-bold text-zinc-500">SLUG</TableHead>
          <TableHead className="text-right text-xs font-bold text-zinc-500 pr-8">ACTIONS</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories.length === 0 ? (
          <TableRow>
            <TableCell colSpan={3} className="h-32 text-center text-zinc-400 text-sm font-medium">
              Belum ada kategori.
            </TableCell>
          </TableRow>
        ) : (
          categories.map((cat) => (
            <TableRow key={cat.id} className="hover:bg-zinc-50/50 transition-colors group">
              <TableCell className="font-bold text-sm text-zinc-900 pl-8">{cat.name}</TableCell>
              <TableCell className="text-xs font-medium text-zinc-500">{cat.slug}</TableCell>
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
                       <Link href={`/admin/categories/${cat.id}`} className="flex items-center w-full px-3 py-2 cursor-pointer">
                         <FileEdit className="mr-3 h-4 w-4 text-zinc-900" /> <span className="text-sm font-medium">Edit Details</span>
                       </Link>
                     </DropdownMenuItem>
                     <DropdownMenuSeparator />
                     <DropdownMenuItem 
                       onClick={() => handleDelete(cat.id)}
                       disabled={isDeleting === cat.id}
                       className="cursor-pointer rounded-lg py-2 text-red-600 focus:text-red-700 focus:bg-red-50"
                     >
                       {isDeleting === cat.id ? (
                         <Loader2 className="mr-3 h-4 w-4 animate-spin" />
                       ) : (
                         <Trash className="mr-3 h-4 w-4" />
                       )}
                       <span className="text-sm font-medium">Hapus Kategori</span>
                     </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
