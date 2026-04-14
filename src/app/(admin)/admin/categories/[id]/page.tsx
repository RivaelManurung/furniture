import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Here you would fetch the category by ID
  const category = {
    id,
    name: "Living Room",
    slug: "living-room",
    description: "Furniture and decor for your living room space.",
    isActive: true
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/categories" className={buttonVariants({ variant: "outline", size: "icon" })}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Category</h1>
          <p className="text-muted-foreground mt-1">Update category details for ID: {id}.</p>
        </div>
      </div>

      <form className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Category Details</CardTitle>
            <CardDescription>Basic information about the category.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" defaultValue={category.name} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input id="slug" name="slug" defaultValue={category.slug} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={category.description} className="min-h-[100px]" />
            </div>
            <div className="flex items-center space-x-2 pt-2">
              <Switch id="isActive" name="isActive" defaultChecked={category.isActive} />
              <Label htmlFor="isActive">Active (Visible on store)</Label>
            </div>
          </CardContent>
          <CardFooter className="justify-end border-t p-4 mt-4 bg-gray-50/50">
            <div className="flex gap-2">
              <Link href="/admin/categories" className={buttonVariants({ variant: "outline" })}>
                Cancel
              </Link>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" /> Update Category
              </Button>
            </div>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
