import { buttonVariants } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCategories } from "@/app/actions/admin";
import CategoryListClient from "./CategoryListClient";
import { cn } from "@/lib/utils";

export default async function CategoriesPage() {
  const categoriesRes = await getCategories();
  const categories = categoriesRes.success ? JSON.parse(JSON.stringify(categoriesRes.data)) : [];

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Product Categories
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Gunakan kategori untuk mengelompokkan koleksi furniture Anda.
          </p>
        </div>
        <Link href="/admin/categories/create" className={cn(buttonVariants(), "rounded-full px-6 h-11 text-xs font-bold bg-zinc-900 hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200")}>
          <Plus className="mr-2 h-4 w-4" /> Tambah Kategori
        </Link>
      </div>

      <Card className="border-zinc-200 shadow-sm rounded-3xl overflow-hidden">
        <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 px-8 py-5">
          <div>
            <CardTitle className="text-lg font-bold tracking-tight">Daftar Kategori</CardTitle>
            <CardDescription className="text-xs text-zinc-500">Total {categories.length} Kategori Tersedia</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <CategoryListClient initialCategories={categories} />
        </CardContent>
      </Card>
    </div>
  );
}
