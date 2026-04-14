import prisma from "@/lib/prisma";
import ProductListClient from "./ProductListClient";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      category: true,
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="p-4 md:p-10 bg-white min-h-screen">
      <ProductListClient initialProducts={JSON.parse(JSON.stringify(products))} />
    </div>
  );
}
