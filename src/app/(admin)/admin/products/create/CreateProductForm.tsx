"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Save, 
  UploadCloud, 
  X, 
  Loader2, 
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  MoveUp,
  MoveDown
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { upsertProduct } from "@/app/actions/admin";
import { cn } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().min(3, "Nama produk minimal 3 karakter."),
  slug: z.string().min(3, "Slug wajib diisi."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
  sku: z.string().min(2, "SKU wajib diisi."),
  price: z.coerce.number().min(1, "Harga harus lebih besar dari 0."),
  comparePrice: z.coerce.number().optional(),
  stock: z.coerce.number().min(0, "Stok tidak boleh negatif."),
  weight: z.coerce.number().min(1, "Berat minimal 1 gram."),
  material: z.string().optional(),
  dimensions: z.string().optional(),
  status: z.enum(["ACTIVE", "DRAFT"]),
  categoryId: z.string().min(1, "Pilih kategori."),
  isFeatured: z.boolean().default(false),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface CreateProductFormProps {
  categories: any[];
}

export default function CreateProductForm({ categories }: CreateProductFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<{ url: string; file?: File; isPrimary: boolean }[]>([]);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      status: "DRAFT",
      stock: 0,
      weight: 1000,
      isFeatured: false,
    },
  });

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue("name", val, { shouldValidate: true });
    setValue("slug", generateSlug(val));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages = Array.from(files).map((file, index) => ({
      url: URL.createObjectURL(file), // Local preview
      file: file,
      isPrimary: images.length === 0 && index === 0,
    }));

    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const setPrimary = (index: number) => {
    setImages(prev => prev.map((img, i) => ({ ...img, isPrimary: i === index })));
  };

  const onSubmit = async (data: ProductFormValues) => {
    if (images.length === 0) {
      alert("Wajib upload minimal 1 foto produk.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulation: In real apps, we'd upload files to Cloudinary/S3 here
      // and get the persistent URLs. For now, we use simulation logic.
      const imagePayload = images.map((img, index) => ({
        url: img.url, // In production, this would be the CDN URL
        isPrimary: img.isPrimary,
        sortOrder: index,
      }));

      const res = await upsertProduct({
        ...data,
        images: imagePayload,
      });

      if (res.success) {
        router.push("/admin/products");
      } else {
        alert(res.error);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 w-full max-w-6xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <Link 
          href="/admin/products" 
          className={cn(buttonVariants({ variant: "outline", size: "icon" }), "rounded-full h-12 w-12 border-zinc-200 shadow-sm")}
        >
          <ArrowLeft className="h-4 w-4 text-zinc-600" />
        </Link>
        <div className="flex flex-col">
          <h1 className="text-4xl font-black tracking-tighter text-zinc-900 uppercase italic leading-none">
            Tambah <span className="font-light not-italic text-zinc-300">Produk</span>
          </h1>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2">
            Konfigurasi detail produk, harga, dan galeri foto.
          </p>
        </div>
        <div className="md:ml-auto flex items-center gap-3">
          <Button 
            disabled={isSubmitting} 
            onClick={handleSubmit(onSubmit)} 
            className="rounded-full px-8 h-12 bg-zinc-900 font-black text-[10px] uppercase tracking-widest shadow-xl shadow-zinc-200"
          >
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            SIMPAN PRODUK
          </Button>
        </div>
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
        {/* Main Content (Left) */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-[2.5rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Informasi Produk</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Nama Produk</Label>
                <Input 
                  placeholder="Contoh: Sofa Minimalis Retro" 
                  className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200"
                  {...register("name", { onChange: handleNameChange })}
                />
                {errors.name && <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest mt-1">{errors.name.message}</p>}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">URL Slug</Label>
                  <Input 
                    {...register("slug")} 
                    className="h-12 rounded-2xl bg-zinc-100 font-bold lowercase text-[10px] border-zinc-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">SKU / Kode Produk</Label>
                  <Input 
                    placeholder="MBN-SOF-001"
                    className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200 font-mono tracking-widest"
                    {...register("sku")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Deskripsi Lengkap</Label>
                <Textarea 
                  placeholder="Detail material, kenyamanan, dan gaya desain..." 
                  className="min-h-[160px] rounded-3xl bg-zinc-50/50 border-zinc-200 p-6 leading-relaxed"
                  {...register("description")} 
                />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Galeri & Media</CardTitle>
              <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest">{images.length} Foto</Badge>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {images.map((img, i) => (
                  <div key={i} className={cn(
                    "relative aspect-square rounded-2xl overflow-hidden border-2 transition-all group",
                    img.isPrimary ? "border-zinc-900" : "border-zinc-100"
                  )}>
                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                    <div className="absolute top-2 right-2 flex gap-1 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                       <Button 
                         type="button"
                         size="icon" 
                         variant="destructive" 
                         className="h-7 w-7 rounded-full"
                         onClick={() => removeImage(i)}
                       >
                         <X size={14} />
                       </Button>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                       <Button 
                         type="button"
                         onClick={() => setPrimary(i)}
                         variant={img.isPrimary ? "default" : "secondary"}
                         className="w-full h-8 rounded-full text-[8px] font-black uppercase tracking-widest"
                       >
                         {img.isPrimary ? <CheckCircle2 size={12} className="mr-1" /> : null}
                         {img.isPrimary ? "UTAMA" : "SET UTAMA"}
                       </Button>
                    </div>
                  </div>
                ))}
                
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:bg-zinc-50 hover:border-zinc-300 transition-all"
                >
                  <UploadCloud size={24} />
                  <span className="text-[9px] font-black uppercase tracking-widest">Tambah Foto</span>
                </button>
              </div>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                multiple 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
              
              <div className="p-6 bg-zinc-50 rounded-[1.5rem] border border-zinc-100 flex gap-4 max-w-md">
                 <AlertTriangle size={20} className="text-amber-500 shrink-0" />
                 <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-loose">
                   Resolusi terbaik 1000x1200px. Foto pertama akan menjadi sampul utama produk.
                 </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Spesifikasi & Harga</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Harga Jual (Rp)</Label>
                  <Input type="number" placeholder="0" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("price")} />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Harga Coret (Rp)</Label>
                  <Input type="number" placeholder="0" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("comparePrice")} />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Stok Inventaris</Label>
                  <Input type="number" placeholder="0" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("stock")} />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Berat Produk (Gram)</Label>
                  <Input type="number" placeholder="1000" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("weight")} />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-zinc-100">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Dimensi (P x L x T)</Label>
                  <Input placeholder="120 x 80 x 75 cm" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("dimensions")} />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Material Utama</Label>
                  <Input placeholder="Kayu Jati Grade A" className="h-12 rounded-2xl bg-zinc-50/50 border-zinc-200" {...register("material")} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories & Publish (Right) */}
        <div className="space-y-8">
          <Card className="rounded-[2.5rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Pengorganisasian</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Kategori</Label>
                  <Select onValueChange={(v: string | null) => v && setValue("categoryId", v)}>
                    <SelectTrigger className="h-12 rounded-2xl border-zinc-200 text-[10px] font-black uppercase tracking-widest">
                      <SelectValue placeholder="Pilih Kategori" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-zinc-200 p-2">
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id} className="rounded-xl py-3 text-[10px] font-black uppercase tracking-widest">
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.categoryId && <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest mt-1">Wajib pilih kategori.</p>}
               </div>

               <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Status Publikasi</Label>
                  <Select onValueChange={(v: string | null) => v && setValue("status", v as any)} defaultValue={watch("status")}>
                    <SelectTrigger className="h-12 rounded-2xl border-zinc-200 text-[10px] font-black uppercase tracking-widest">
                      <SelectValue placeholder="Pilih Status" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-zinc-200 p-2">
                      <SelectItem value="ACTIVE" className="rounded-xl py-3 text-[10px] font-black uppercase tracking-widest focus:bg-emerald-50 focus:text-emerald-600">Terbit (Active)</SelectItem>
                      <SelectItem value="DRAFT" className="rounded-xl py-3 text-[10px] font-black uppercase tracking-widest">Draf (Hidden)</SelectItem>
                    </SelectContent>
                  </Select>
               </div>

               <div className="flex items-center justify-between p-6 bg-zinc-900 rounded-[2rem] text-white">
                  <span className="text-[10px] font-black uppercase tracking-widest">Produk Unggulan</span>
                  <input 
                    type="checkbox" 
                    className="h-5 w-5 rounded-lg accent-white text-zinc-900" 
                    {...register("isFeatured")}
                  />
               </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2.5rem] border-zinc-200 shadow-sm overflow-hidden bg-zinc-50">
            <CardContent className="p-8">
              <h4 className="text-[10px] font-black uppercase text-zinc-900 mb-4">Tips Optimasi Produk</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-loose">
                  <CheckCircle2 size={14} className="text-zinc-400 shrink-0" /> Gunakan nama yang spesifik dan SEO friendly.
                </li>
                <li className="flex gap-3 text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-loose">
                  <CheckCircle2 size={14} className="text-zinc-400 shrink-0" /> Minimal 3 foto dengan angle yang berbeda.
                </li>
                <li className="flex gap-3 text-[9px] font-bold text-zinc-500 uppercase tracking-widest leading-loose">
                  <CheckCircle2 size={14} className="text-zinc-400 shrink-0" /> Cantumkan dimensi agar pembeli lebih yakin.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}