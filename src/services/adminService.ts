import prisma from "@/lib/prisma";

export const adminService = {
  async getDashboardStats() {
    const [totalOrders, activeProducts, lowStockCount, deliveredOrders] = await Promise.all([
      prisma.order.count(),
      prisma.product.count({ where: { status: "ACTIVE" } }),
      prisma.product.count({ where: { stock: { lte: 5 } } }),
      prisma.order.findMany({
        where: { status: "DELIVERED" },
        select: { total: true }
      }),
    ]);

    const totalRevenue = deliveredOrders.reduce((acc, curr) => acc + Number(curr.total), 0);

    const topProducts = await prisma.product.findMany({
      take: 5,
      orderBy: {
        orderItems: { _count: "desc" }
      },
      include: {
        _count: { select: { orderItems: true } },
        category: true,
        images: { where: { isPrimary: true }, take: 1 }
      }
    });

    return {
      totalOrders,
      activeProducts,
      lowStockCount,
      totalRevenue,
      topProducts
    };
  },

  async getCategories() {
    return prisma.category.findMany({
      orderBy: { name: "asc" }
    });
  },

  async getCategoryById(id: string) {
    return prisma.category.findUnique({
      where: { id },
      include: {
        _count: { select: { products: true } }
      }
    });
  },

  async deleteCategory(id: string) {
    return prisma.category.delete({ where: { id } });
  },

  async createCategory(data: { name: string; slug: string; description?: string }) {
    return prisma.category.create({ data });
  }
};
