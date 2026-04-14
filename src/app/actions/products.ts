"use server";

import { productService } from "@/services/productService";
import { ActionResult } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function getProducts(params: any = {}): Promise<ActionResult> {
  try {
    const { products, totalCount } = await productService.getAll(params);
    return { success: true, data: { products, totalCount } };
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return { success: false, error: "Gagal memuat produk", data: [] };
  }
}

export async function getProductById(id: string): Promise<ActionResult> {
  try {
    const product = await productService.getById(id);
    if (!product) return { success: false, error: "Produk tidak ditemukan" };
    return { success: true, data: product };
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return { success: false, error: "Gagal memuat detail produk" };
  }
}
