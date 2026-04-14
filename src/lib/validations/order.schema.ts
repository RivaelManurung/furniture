import { z } from "zod";

export const OrderItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  price: z.number().min(0),
  quantity: z.number().min(1),
});

export const OrderCreateSchema = z.object({
  recipientName: z.string().min(2, "Nama penerima minimal 2 karakter"),
  phone: z.string().min(8, "Nomor HP minimal 8 digit"),
  address: z.string().min(5, "Alamat minimal 5 karakter"),
  city: z.string().min(2, "Kota minimal 2 karakter"),
  province: z.string().optional(),
  postalCode: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(OrderItemSchema).min(1, "Pesanan tidak boleh kosong"),
});

export type OrderCreateInput = z.infer<typeof OrderCreateSchema>;
