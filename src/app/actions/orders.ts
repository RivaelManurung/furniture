"use server";

import { orderService } from "@/services/orderService";
import { OrderCreateSchema } from "@/lib/validations/order.schema";
import { ActionResult } from "@/lib/types";

export async function createOrder(rawData: any): Promise<ActionResult> {
  const validated = OrderCreateSchema.safeParse(rawData);

  if (!validated.success) {
    return { 
      success: false, 
      error: "Data pesanan tidak valid", 
      fieldErrors: validated.error.flatten().fieldErrors 
    };
  }

  try {
    const newOrder = await orderService.create(validated.data);

    // Generate WhatsApp Link
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6282181747593"; 
    const message = `Halo, saya ingin memesan:
${newOrder.items.map(item => `- ${item.name} (x${item.quantity})`).join('\n')}
Total: Rp ${Number(newOrder.total).toLocaleString('id-ID')}
Nama: ${newOrder.recipientName}
HP: ${newOrder.phone}`;

    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

    return {
      success: true,
      data: {
        orderNumber: newOrder.orderNumber,
        waLink,
      },
    };
  } catch (error) {
    console.error("Failed to create order:", error);
    return { success: false, error: "Gagal membuat pesanan" };
  }
}
