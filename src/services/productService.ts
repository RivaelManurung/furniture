import prisma from "@/lib/prisma";
import { ProductUpsertInput } from "@/lib/validations/product.schema";
import { Prisma } from "@prisma/client";

export const productService = {
  async getAll({ 
    limit = 12, 
    offset = 0, 
    where = {}, 
    orderBy = { createdAt: "desc" } as Prisma.ProductOrderByWithRelationInput
  }: {
    limit?: number;
    offset?: number;
    where?: Prisma.ProductWhereInput;
    orderBy?: Prisma.ProductOrderByWithRelationInput;
  } = {}) {
    const [products, totalCount] = await Promise.all([
      prisma.product.findMany({
        where: { ...where, status: "ACTIVE" },
        orderBy,
        take: limit,
        skip: offset,
        include: {
          category: true,
          images: {
            where: { isPrimary: true },
            take: 1,
          },
        },
      }),
      prisma.product.count({ where: { ...where, status: "ACTIVE" } }),
    ]);

    return { products, totalCount };
  },

  async getById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        images: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  },

  async upsert(data: ProductUpsertInput) {
    const { id, images, ...productData } = data;

    if (id) {
      return prisma.product.update({
        where: { id },
        data: {
          ...productData,
          images: {
            deleteMany: {},
            create: images,
          },
        },
      });
    }

    return prisma.product.create({
      data: {
        ...productData,
        images: {
          create: images,
        },
      },
    });
  },

  async delete(id: string) {
    return prisma.product.delete({ where: { id } });
  },
};
