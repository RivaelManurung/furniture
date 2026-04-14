"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createCategory } from "@/app/actions/admin";
import { cn } from "@/lib/utils";

export default function CategoryForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      name: "",
      slug: "",
      description: "",
    }
  });

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  };

  const onNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue("name", val);
    setValue("slug", generateSlug(val));
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    const res = await createCategory(data);
    if (res.success) {
      router.push("/admin/categories");
      router.refresh();
    } else {
      alert(res.error || "Gagal membuat kategori");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col gap-10 w-full">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className={cn(buttonVariants({ variant: "outline", size: "icon" }), "rounded-full h-11 w-11 border-zinc-200")}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Kategori Baru
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Informasi dasar untuk pengelompokan produk.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="rounded-[2rem] border-zinc-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
            <CardTitle className="text-lg font-bold tracking-tight">Detail Kategori</CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-zinc-500 uppercase">Nama Kategori</Label>
              <Input 
                placeholder="Contoh: Ruang Tamu" 
                className="h-11 rounded-xl bg-zinc-50/50 border-zinc-200"
                {...register("name", { required: true, onChange: onNameChange })}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-zinc-500 uppercase">Slug</Label>
              <Input 
                placeholder="ruang-tamu" 
                className="h-11 rounded-xl bg-zinc-100 border-zinc-200 font-medium text-xs"
                {...register("slug", { required: true })}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-zinc-500 uppercase">Deskripsi</Label>
              <Textarea 
                placeholder="Penjelasan singkat mengenai kategori ini..." 
                className="min-h-[120px] rounded-2xl bg-zinc-50/50 border-zinc-200 p-6"
                {...register("description")}
              />
            </div>
          </CardContent>
          <CardFooter className="p-8 bg-zinc-50/50 border-t border-zinc-100 flex justify-end gap-3">
             <Link href="/admin/categories" className={cn(buttonVariants({ variant: "outline" }), "rounded-full px-8 h-11 text-xs font-bold")}>
               BATAL
             </Link>
             <Button 
                disabled={isSubmitting}
                className="rounded-full px-8 h-11 bg-zinc-900 font-bold text-xs shadow-lg shadow-zinc-200"
              >
               {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
               SIMPAN KATEGORI
             </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
