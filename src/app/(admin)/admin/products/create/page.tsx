import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/app/actions/admin";

export default async function CreateProductPage() {
  const categoriesRes = await getCategories();
  const categories = categoriesRes.success ? JSON.parse(JSON.stringify(categoriesRes.data)) : [];

  return <ProductForm categories={categories} />;
}
