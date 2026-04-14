import { z } from "zod";

export const ProductStatusSchema = z.enum(["ACTIVE", "DRAFT", "INACTIVE"]);

export const ProductImageSchema = z.object({
  url: z.string().url("URL gambar tidak valid"),
  isPrimary: z.boolean().default(false),
  sortOrder: z.number().default(0),
});

export const ProductUpsertSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, "Nama produk minimal 3 karakter"),
  slug: z.string().min(3, "Slug minimal 3 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  sku: z.string().min(3, "SKU minimal 3 karakter"),
  price: z.coerce.number().min(0, "Harga tidak boleh negatif"),
  comparePrice: z.coerce.number().optional().nullable(),
  stock: z.coerce.number().min(0, "Stok tidak boleh negatif"),
  weight: z.coerce.number().min(0, "Berat tidak boleh negatif"),
  material: z.string().optional().nullable(),
  dimensions: z.string().optional().nullable(),
  status: ProductStatusSchema.default("DRAFT"),
  categoryId: z.string().min(1, "Kategori wajib dipilih"),
  isFeatured: z.boolean().default(false),
  images: z.array(ProductImageSchema).min(1, "Minimal harus ada satu gambar"),
});

export type ProductUpsertInput = z.infer<typeof ProductUpsertSchema>;
