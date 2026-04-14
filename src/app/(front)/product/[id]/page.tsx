import { getProductById, getProducts } from "@/app/actions/products";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "../ProductDetailClient";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getProductById(id);
  
  if (!result.success || !result.data) return { title: "Product Not Found" };
  const product = result.data;

  return {
    title: `${product.name} | Mebelin Furniture`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.substring(0, 160),
      images: product.images?.[0]?.url ? [product.images[0].url] : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description.substring(0, 160),
      images: product.images?.[0]?.url ? [product.images[0].url] : [],
    }
  };
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  
  // 1. Fetch main product
  const result = await getProductById(id);

  if (!result.success || !result.data) {
    return notFound();
  }

  const product = result.data;

  // 2. Fetch related products (same category)
  const relatedRes = await getProducts({
    category: product.category.name,
    limit: 4,
    sortBy: "default"
  });

  const relatedProducts = relatedRes.success && relatedRes.data
    ? relatedRes.data.products.filter((p: any) => p.id !== product.id) 
    : [];

  const serializedProduct = JSON.parse(JSON.stringify(product));
  const serializedRelated = JSON.parse(JSON.stringify(relatedProducts));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-white min-h-screen">
      <Link 
        href="/catalog" 
        className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 hover:text-zinc-900 mb-12 transition-colors group"
      >
        <ChevronLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> Kembali ke Katalog
      </Link>

      <ProductDetailClient 
        product={serializedProduct} 
        relatedProducts={serializedRelated} 
      />
    </div>
  );
}
