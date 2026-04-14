import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your store preferences & WhatsApp integration.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
            <CardDescription>Update your store name and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input id="storeName" defaultValue="Mebelin Furniture" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Support Email</Label>
              <Input id="email" type="email" defaultValue="support@mebelin.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Store Address</Label>
              <Textarea id="address" defaultValue="Jl. Kebon Jeruk No 123, Jakarta" />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>WhatsApp Order Settings</CardTitle>
            <CardDescription>Configure how customers contact you to order.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="waNumber">WhatsApp Number</Label>
              <Input id="waNumber" defaultValue="6281234567890" placeholder="e.g. 62812xxxxx" />
              <p className="text-xs text-muted-foreground">Include country code (e.g., 62) without + or 0 in front.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="waTemplate">Default Message Template</Label>
              <Textarea 
                id="waTemplate" 
                defaultValue="Halo Admin Mebelin,\n\nSaya tertarik untuk memesan produk berikut:\n*{product_name}*\nHarga: {product_price}\n\nApakah stoknya masih tersedia?" 
                className="min-h-[150px]"
              />
              <p className="text-xs text-muted-foreground">Variables you can use: {`{product_name}`}, {`{product_price}`}.</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
