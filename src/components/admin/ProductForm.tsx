"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TiptapEditor } from "./TiptapEditor";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Save, 
  UploadCloud, 
  X, 
  Loader2, 
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { upsertProduct } from "@/app/actions/admin";
import { cn } from "@/lib/utils";
import { ProductUpsertSchema, ProductUpsertInput } from "@/lib/validations/product.schema";

interface ProductFormProps {
  categories: any[];
  initialData?: any;
}

export default function ProductForm({ categories, initialData }: ProductFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<{ url: string; file?: File; isPrimary: boolean }[]>([]);

  const isEdit = !!initialData;

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ProductUpsertInput>({
    resolver: zodResolver(ProductUpsertSchema) as any,
    defaultValues: initialData ? {
      id: initialData.id,
      name: initialData.name,
      slug: initialData.slug,
      description: initialData.description || "",
      sku: initialData.sku || "",
      price: Number(initialData.price),
      comparePrice: Number(initialData.comparePrice) || 0,
      stock: initialData.stock,
      weight: initialData.weight,
      categoryId: initialData.categoryId,
      status: initialData.status,
      isFeatured: initialData.isFeatured,
      material: initialData.material || "",
      dimensions: initialData.dimensions || "",
      images: initialData.images?.map((img: any) => ({
        url: img.url,
        isPrimary: img.isPrimary,
        sortOrder: img.sortOrder || 0
      })) || []
    } : {
      status: "DRAFT",
      stock: 0,
      weight: 1000,
      isFeatured: false,
      images: [],
      description: "",
      name: "",
      sku: "",
      slug: "",
      price: 0,
      categoryId: categories[0]?.id || "",
    },
  });

  useEffect(() => {
    if (initialData?.images) {
      setImages(initialData.images.map((img: any) => ({
        url: img.url,
        isPrimary: img.isPrimary,
      })));
    }
  }, [initialData]);

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue("name", val, { shouldValidate: true });
    if (!isEdit) {
      setValue("slug", generateSlug(val));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages = Array.from(files).map((file, index) => ({
      url: URL.createObjectURL(file), 
      file: file,
      isPrimary: images.length === 0 && index === 0,
    }));

    const updatedImages = [...images, ...newImages];
    setImages(updatedImages);
    setValue("images", updatedImages as any, { shouldValidate: true });
  };

  const removeImage = (index: number) => {
    const filtered = images.filter((_, i) => i !== index);
    setImages(filtered);
    setValue("images", filtered as any, { shouldValidate: true });
  };

  const setPrimary = (index: number) => {
    const updated = images.map((img, i) => ({ ...img, isPrimary: i === index }));
    setImages(updated);
    setValue("images", updated as any, { shouldValidate: true });
  };

  const onSubmit = async (data: ProductUpsertInput) => {
    if (images.length === 0) {
      alert("Wajib upload minimal 1 foto produk.");
      return;
    }

    setIsSubmitting(true);
    try {
      const imagePayload = images.map((img, index) => ({
        url: img.url, 
        isPrimary: img.isPrimary,
        sortOrder: index,
      }));

      const res = await upsertProduct({
        ...data,
        images: imagePayload,
      });

      if (res.success) {
        router.push("/admin/products");
        router.refresh();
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
    <div className="flex flex-col gap-10 w-full pb-20">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <Link 
          href="/admin/products" 
          className={cn(buttonVariants({ variant: "outline", size: "icon" }), "rounded-full h-11 w-11 border-zinc-200 shadow-sm transition-all hover:bg-zinc-50")}
        >
          <ArrowLeft className="h-4 w-4 text-zinc-600" />
        </Link>
        <div className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            {isEdit ? "Edit Produk" : "Tambah Produk Baru"}
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            {isEdit ? `Mengubah detail produk: ${initialData.name}` : "Konfigurasi detail produk, harga, dan galeri foto."}
          </p>
        </div>
        <div className="md:ml-auto flex items-center gap-3">
          <Button 
            disabled={isSubmitting} 
            onClick={handleSubmit(onSubmit)} 
            className="rounded-full px-8 h-11 bg-zinc-900 font-bold text-xs transition-all hover:scale-[1.02] shadow-lg shadow-zinc-200"
          >
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            SIMPAN PRODUK
          </Button>
        </div>
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-[2rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-bold tracking-tight">Informasi Produk</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase">Nama Produk</Label>
                <Input 
                  placeholder="Contoh: Sofa Minimalis Retro" 
                  className="h-11 rounded-xl bg-zinc-50/50 border-zinc-200"
                  {...register("name", { onChange: handleNameChange })}
                />
                {errors.name && <p className="text-xs text-red-500 font-medium mt-1">{errors.name.message}</p>}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-zinc-500 uppercase">URL Slug</Label>
                  <Input 
                    {...register("slug")} 
                    className="h-11 rounded-xl bg-zinc-100 font-medium text-xs border-zinc-200"
                  />
                  {errors.slug && <p className="text-xs text-red-500 font-medium mt-1">{errors.slug.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold text-zinc-500 uppercase">SKU / Kode Produk</Label>
                  <Input 
                    placeholder="MBN-SOF-001"
                    className="h-11 rounded-xl bg-zinc-50/50 border-zinc-200 font-mono"
                    {...register("sku")}
                  />
                  {errors.sku && <p className="text-xs text-red-500 font-medium mt-1">{errors.sku.message}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-bold text-zinc-500 uppercase">Deskripsi Lengkap</Label>
                <TiptapEditor 
                  content={watch("description")} 
                  onChange={(val) => setValue("description", val, { shouldValidate: true })} 
                />
                <p className="text-[10px] text-zinc-400 font-medium italic">Gunakan format di atas untuk membuat deskripsi yang lebih menarik (Bullet, Bold, Judul).</p>
                {errors.description && <p className="text-xs text-red-500 font-medium mt-1">{errors.description.message}</p>}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8 flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold tracking-tight">Galeri & Media</CardTitle>
              <Badge variant="outline" className="text-[10px] font-bold text-zinc-400">{images.length} FOTO</Badge>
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
                         className="h-7 w-7 rounded-full shadow-lg"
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
                         className="w-full h-8 rounded-full text-[10px] font-bold"
                       >
                         {img.isPrimary && <CheckCircle2 size={12} className="mr-1" />}
                         {img.isPrimary ? "UTAMA" : "SET UTAMA"}
                       </Button>
                    </div>
                  </div>
                ))}
                
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:bg-zinc-50 hover:border-zinc-300 transition-all group"
                >
                  <UploadCloud size={24} className="group-hover:-translate-y-1 transition-transform" />
                  <span className="text-[10px] font-bold">TAMBAH FOTO</span>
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
              {errors.images && <p className="text-xs text-red-500 font-medium mt-1">{errors.images.message}</p>}
              
              <div className="p-6 bg-zinc-50 rounded-2xl border border-zinc-100 flex gap-4 max-w-md mt-6">
                 <AlertTriangle size={20} className="text-amber-500 shrink-0" />
                 <p className="text-xs font-medium text-zinc-500 leading-relaxed">
                   Resolusi terbaik 1000x1200px. Foto pertama akan menjadi sampul utama produk.
                 </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="rounded-[2rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-bold tracking-tight">Pengorganisasian</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
               <div className="space-y-3">
                  <Label className="text-xs font-bold text-zinc-500 uppercase">Kategori</Label>
                  <Select 
                    onValueChange={(v) => setValue("categoryId", v || "", { shouldValidate: true })} 
                    value={watch("categoryId")}
                  >
                    <SelectTrigger className="h-11 rounded-xl border-zinc-200 text-xs font-bold focus:ring-zinc-900/5">
                      <SelectValue>
                        {categories.find(c => c.id === watch("categoryId"))?.name || "PILIH KATEGORI"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-zinc-200 p-2">
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id} className="rounded-lg py-3 text-xs font-bold uppercase">
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.categoryId && <p className="text-xs text-red-500 font-medium mt-1">{errors.categoryId.message}</p>}
               </div>

               <div className="space-y-3">
                  <Label className="text-xs font-bold text-zinc-500 uppercase">Status Publikasi</Label>
                  <Select onValueChange={(v: any) => setValue("status", v)} defaultValue={watch("status")}>
                    <SelectTrigger className="h-11 rounded-xl border-zinc-200 text-xs font-bold focus:ring-zinc-900/5">
                      <SelectValue placeholder="PILIH STATUS" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-zinc-200 p-2">
                      <SelectItem value="ACTIVE" className="rounded-lg py-3 text-xs font-bold focus:bg-emerald-50 focus:text-emerald-600">TERBIT (ACTIVE)</SelectItem>
                      <SelectItem value="DRAFT" className="rounded-lg py-3 text-xs font-bold">DRAF (HIDDEN)</SelectItem>
                      <SelectItem value="INACTIVE" className="rounded-lg py-3 text-xs font-bold">NONAKTIF</SelectItem>
                    </SelectContent>
                  </Select>
               </div>

               <div className="flex items-center justify-between p-6 bg-zinc-900 rounded-[1.5rem] text-white shadow-lg">
                  <span className="text-xs font-bold uppercase">Produk Unggulan</span>
                  <input 
                    type="checkbox" 
                    className="h-5 w-5 rounded-lg accent-white text-zinc-900 cursor-pointer" 
                    {...register("isFeatured")}
                  />
               </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-zinc-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 p-8">
              <CardTitle className="text-lg font-bold tracking-tight">Finansial & Stok</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase">Harga Jual (Rp)</Label>
                <Input type="number" className="h-11 rounded-xl bg-zinc-50/50 border-zinc-200 font-bold" {...register("price")} />
                {errors.price && <p className="text-xs text-red-500 font-medium mt-1">{errors.price.message}</p>}
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-zinc-500 uppercase">Stok Inventaris</Label>
                <Input type="number" className="h-11 rounded-xl bg-zinc-50/50 border-zinc-200 font-bold" {...register("stock")} />
                {errors.stock && <p className="text-xs text-red-500 font-medium mt-1">{errors.stock.message}</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
