"use client";

import { useState } from "react";
import { MessageCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { createOrder } from "@/app/actions/orders";

interface OrderButtonProps {
  product: {
    id: string;
    name: string;
    price: number | any;
  };
  className?: string;
  children?: React.ReactNode;
}

export function OrderButton({ product, className, children }: OrderButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const formatIDR = (price: any) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(price));

  const handleOrder = async () => {
    setIsProcessing(true);
    
    // Create lead in DB
    const res = await createOrder({
      items: [{
        productId: product.id,
        name: product.name,
        price: Number(product.price),
        quantity: 1
      }]
    });

    if (res.success && res.data?.waLink) {
      window.open(res.data.waLink, "_blank");
    } else {
      const orderRef = res.success && res.data ? ` [Ref: ${res.data.orderNumber}]` : "";
      const text = `Halo Admin Mebelin,\n\nSaya tertarik untuk memesan produk berikut:\n*${product.name}*${orderRef}\nHarga: ${formatIDR(product.price)}\n\nApakah stoknya masih tersedia?`;
      window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(text)}`, "_blank");
    }
    setIsProcessing(false);
  };

  return (
    <button 
      onClick={handleOrder}
      disabled={isProcessing}
      className={cn(
        buttonVariants({ size: "lg", variant: "default" }), 
        className
      )}
    >
      {isProcessing ? (
        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
      ) : (
        <MessageCircle className="mr-3 h-5 w-5" />
      )}
      {children || "Pesan via WhatsApp"}
    </button>
  );
}
