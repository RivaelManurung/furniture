import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

import ProductForm from "@/components/admin/ProductForm";
import { getCategories } from "@/app/actions/admin";
import { getProductById } from "@/app/actions/products";
import { notFound } from "next/navigation";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const [productRes, categoriesRes] = await Promise.all([
    getProductById(id),
    getCategories()
  ]);

  if (!productRes.success || !productRes.data) {
    return notFound();
  }

  const categories = categoriesRes.success ? JSON.parse(JSON.stringify(categoriesRes.data)) : [];
  const initialData = JSON.parse(JSON.stringify(productRes.data));

  return <ProductForm categories={categories} initialData={initialData} />;
}
