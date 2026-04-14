"use server";

import { adminService } from "@/services/adminService";
import { productService } from "@/services/productService";
import { orderService } from "@/services/orderService";
import { ProductUpsertSchema } from "@/lib/validations/product.schema";
import { ActionResult } from "@/lib/types";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

/**
 * Helper to check if user is admin
 */
async function checkAdmin() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
}

export async function getAdminStats(): Promise<ActionResult> {
  try {
    await checkAdmin();
    const stats = await adminService.getDashboardStats();
    return { success: true, data: stats };
  } catch (error: any) {
    console.error("Admin stats error:", error);
    return { success: false, error: error.message };
  }
}

export async function getAdminOrders(): Promise<ActionResult> {
  try {
    await checkAdmin();
    const orders = await orderService.getAllAdmin();
    return { success: true, data: orders };
  } catch (error: any) {
    console.error("Admin orders error:", error);
    return { success: false, error: error.message };
  }
}

export async function upsertProduct(rawData: any): Promise<ActionResult> {
  try {
    await checkAdmin();
    const validated = ProductUpsertSchema.parse(rawData);
    const product = await productService.upsert(validated);
    
    revalidatePath("/admin/products");
    revalidatePath("/catalog");
    revalidatePath(`/product/${product.id}`);
    
    return { success: true, data: JSON.parse(JSON.stringify(product)) };
  } catch (error: any) {
    console.error("Upsert product error:", error);
    return { success: false, error: error.message || "Gagal menyimpan produk" };
  }
}

export async function deleteProduct(id: string): Promise<ActionResult> {
  try {
    await checkAdmin();
    await productService.delete(id);
    revalidatePath("/admin/products");
    revalidatePath("/catalog");
    return { success: true };
  } catch (error: any) {
    console.error("Delete product error:", error);
    return { success: false, error: error.message || "Gagal menghapus produk" };
  }
}

export async function getCategories(): Promise<ActionResult> {
  try {
    const categories = await adminService.getCategories();
    return { success: true, data: categories };
  } catch (error) {
    return { success: false, error: "Gagal memuat kategori" };
  }
}

export async function deleteCategory(id: string): Promise<ActionResult> {
  try {
    await checkAdmin();
    // Check if category has products before deleting (Prisma will throw error anyway, but we can be explicit if needed)
    await adminService.deleteCategory(id);
    revalidatePath("/admin/categories");
    return { success: true };
  } catch (error: any) {
    console.error("Delete category error:", error);
    return { success: false, error: error.message || "Gagal menghapus kategori" };
  }
}

export async function createCategory(data: { name: string; slug: string; description?: string }): Promise<ActionResult> {
  try {
    await checkAdmin();
    const category = await adminService.createCategory(data);
    revalidatePath("/admin/categories");
    return { success: true, data: JSON.parse(JSON.stringify(category)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
export async function updateOrderStatus(id: string, status: any): Promise<ActionResult> {
  try {
    await checkAdmin();
    const updated = await orderService.updateStatus(id, status);
    revalidatePath("/admin/orders");
    return { success: true, data: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
