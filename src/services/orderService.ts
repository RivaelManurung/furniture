import prisma from "@/lib/prisma";
import { OrderCreateInput } from "@/lib/validations/order.schema";

export const orderService = {
  async create(data: OrderCreateInput) {
    const orderNumber = this.generateOrderNumber();
    const subtotal = data.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return prisma.order.create({
      data: {
        orderNumber,
        status: "PENDING",
        paymentStatus: "UNPAID",
        subtotal,
        shippingCost: 0,
        total: subtotal,
        recipientName: data.recipientName,
        phone: data.phone,
        address: data.address,
        city: data.city,
        province: data.province || "-",
        postalCode: data.postalCode || "-",
        notes: data.notes,
        items: {
          create: data.items.map((item) => ({
            productId: item.productId,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
      include: {
        items: true,
      },
    });
  },

  generateOrderNumber() {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const random = Math.floor(1000 + Math.random() * 9000);
    return `MBL-${year}${month}-${random}`;
  },

  async getAllAdmin() {
    return prisma.order.findMany({
      include: {
        items: true,
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async updateStatus(id: string, status: any) {
    return prisma.order.update({
      where: { id },
      data: { status },
    });
  },
};
