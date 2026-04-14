"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCart } from "@/store/useCart";
import { createOrder } from "@/app/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import { Loader2, ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

const checkoutSchema = z.object({
  name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  phone: z.string().min(10, "Nomor WhatsApp tidak valid"),
  address: z.string().min(10, "Alamat lengkap minimal 10 karakter"),
  city: z.string().min(3, "Kota/Kecamatan minimal 3 karakter"),
  notes: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      city: "",
      notes: "",
    },
  });

  const onSubmit = async (values: CheckoutForm) => {
    if (items.length === 0) return;
    
    setIsSubmitting(true);
    try {
      const res = await createOrder({
        recipientName: values.name,
        phone: values.phone,
        address: values.address,
        city: values.city,
        notes: values.notes,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
      });

      if (res.success && res.data?.waLink) {
        clearCart();
        window.location.href = res.data.waLink;
      } else {
        alert("Gagal membuat pesanan. Silakan coba lagi.");
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan teknis.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="w-full px-4 py-8 sm:py-16 bg-white min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Keranjang Belanja Kosong</h1>
        <p className="text-muted-foreground mb-8">Anda belum menambahkan produk apapun ke keranjang.</p>
        <Link href="/catalog">
          <Button>Pilih Produk</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
      <div className="flex items-center gap-2 mb-8">
        <Link href="/catalog" className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Checkout Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Pengiriman</CardTitle>
            </CardHeader>
            <CardContent>
              <form id="checkout-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input 
                    id="name" 
                    placeholder="Contoh: Budi Santoso" 
                    {...form.register("name")}
                  />
                  {form.formState.errors.name && (
                    <p className="text-sm text-red-500">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Nomor WhatsApp</Label>
                  <Input 
                    id="phone" 
                    placeholder="Contoh: 08123456789" 
                    {...form.register("phone")}
                  />
                  {form.formState.errors.phone && (
                    <p className="text-sm text-red-500">{form.formState.errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">Kota / Kecamatan</Label>
                  <Input 
                    id="city" 
                    placeholder="Contoh: Jakarta Selatan" 
                    {...form.register("city")}
                  />
                  {form.formState.errors.city && (
                    <p className="text-sm text-red-500">{form.formState.errors.city.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Alamat Lengkap</Label>
                  <Textarea 
                    id="address" 
                    placeholder="Jl. Mawar No.5, RT 01/RW 02..." 
                    className="min-h-[100px]"
                    {...form.register("address")}
                  />
                  {form.formState.errors.address && (
                    <p className="text-sm text-red-500">{form.formState.errors.address.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Catatan Tambahan (Opsional)</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Contoh: Kirim di atas jam 12 siang" 
                    {...form.register("notes")}
                  />
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card className="bg-muted/30 border-dashed">
            <CardHeader>
              <CardTitle>Ringkasan Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded overflow-hidden bg-white border">
                       <Image 
                        src={item.image || "/placeholder-product.png"} 
                        alt={item.name}
                        fill
                        className="object-cover"
                       />
                    </div>
                    <div>
                      <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.quantity} x Rp {item.price.toLocaleString('id-ID')}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-sm">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                </div>
              ))}

              <Separator />

              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>Rp {getTotalPrice().toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Biaya Pengiriman</span>
                  <span className="text-green-600 font-medium">Dihitung kemudian</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center pt-2">
                <span className="text-lg font-bold">Total Belanja</span>
                <span className="text-2xl font-black text-primary">
                  Rp {getTotalPrice().toLocaleString('id-ID')}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                type="submit" 
                form="checkout-form"
                className="w-full py-6 text-lg font-bold transition-all hover:scale-[1.01]"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  <MessageCircle className="mr-2 h-5 w-5" />
                )}
                Konfirmasi & Pesan via WhatsApp
              </Button>
            </CardFooter>
          </Card>
          
          <p className="text-xs text-center text-muted-foreground">
            Dengan mengklik tombol di atas, anda akan dialihkan ke WhatsApp untuk konfirmasi pembayaran dan pengiriman.
          </p>
        </div>
      </div>
    </div>
  );
}
