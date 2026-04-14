"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/store/useCart";
import { useWishlist } from "@/store/useWishlist";
import { 
  Star, 
  Truck, 
  Heart, 
  Share2, 
  Check, 
  AlertCircle,
  Clock,
  ShoppingCart,
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface ProductDetailClientProps {
  product: any;
  relatedProducts: any[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { toggleItem: toggleWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const images = product.images?.length > 0 
    ? product.images 
    : [{ url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800" }];

  const formatIDR = (price: any) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(price));

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: images[0].url,
      quantity: 1,
      slug: product.slug
    });
    
    // Simulate feedback
    setTimeout(() => {
      setIsAdding(false);
      router.push("/checkout");
    }, 500);
  };

  const handleAddOnly = () => {
     addItem({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: images[0].url,
      quantity: 1,
      slug: product.slug
    });
    alert("Produk ditambahkan ke keranjang!");
  };

  return (
    <div className="space-y-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Gallery Section */}
        <div className="space-y-6">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-zinc-50 border border-zinc-100 shadow-sm group">
            <Image 
              src={images[selectedImage].url} 
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {product.comparePrice && (
              <Badge className="absolute top-8 left-8 bg-black text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-full">
                Hemat {Math.round((1 - Number(product.price) / Number(product.comparePrice)) * 100)}%
              </Badge>
            )}
          </div>
          
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img: any, i: number) => (
                <button 
                  key={i} 
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden border-2 transition-all",
                    selectedImage === i ? "border-black scale-95" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image src={img.url} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-3 w-3 fill-black text-black" />
              ))}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">5.0 (480+ Terjual)</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 mb-4 uppercase italic leading-none">
            {product.name}
          </h1>
          
          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-black text-primary">{formatIDR(product.price)}</span>
            {product.comparePrice && (
              <span className="text-xl text-zinc-300 font-medium line-through">{formatIDR(product.comparePrice)}</span>
            )}
          </div>

          <div 
            className="text-zinc-500 text-lg leading-relaxed mb-10 font-medium opacity-80 uppercase tracking-tight prose prose-zinc max-w-none"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="bg-zinc-50 p-6 rounded-[2rem] border border-zinc-100 flex items-center gap-4">
              <Truck size={24} className="text-zinc-400" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest">Gratis Ongkir</p>
                <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Khusus Pulau Jawa</p>
              </div>
            </div>
            <div className="bg-zinc-50 p-6 rounded-[2rem] border border-zinc-100 flex items-center gap-4">
              <Clock size={24} className="text-zinc-400" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest">Pre-Order</p>
                <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Estimasi 7-14 Hari</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-zinc-100 mt-auto">
            <div className="flex gap-4">
              <Button 
                onClick={handleAddToCart}
                className="flex-1 h-16 rounded-full bg-black text-white font-black text-xs uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-zinc-200"
                disabled={isAdding}
              >
                {isAdding ? "Memproses..." : "Pesan via WhatsApp"}
              </Button>
              <Button 
                variant="outline"
                size="icon"
                onClick={() => toggleWishlist({
                  id: product.id,
                  name: product.name,
                  price: Number(product.price),
                  image: images[0].url,
                  slug: product.slug
                })}
                className={cn(
                  "h-16 w-16 rounded-full border-zinc-200 transition-all",
                  isInWishlist(product.id) ? "bg-red-50 text-red-500 border-red-100" : "hover:bg-zinc-50"
                )}
              >
                <Heart size={20} className={cn(isInWishlist(product.id) && "fill-current")} />
              </Button>
               <Button 
                variant="outline"
                size="icon"
                onClick={handleAddOnly}
                className="h-16 w-16 rounded-full border-zinc-200 hover:bg-zinc-50 transition-all text-zinc-400 hover:text-zinc-900"
              >
                <ShoppingCart size={20} />
              </Button>
            </div>
            <p className="text-center text-[9px] text-zinc-400 font-bold uppercase tracking-widest">
               Stok Tersisa: <span className="text-zinc-900 font-black">{product.stock} Unit</span>
            </p>
          </div>
        </div>
      </div>

      {/* Specifications & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 pt-10">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <Check className="h-4 w-4" /> Spesifikasi Produk
            </h3>
            <div className="bg-zinc-50 rounded-[2.5rem] border border-zinc-100 overflow-hidden">
               <div className="divide-y divide-zinc-200">
                  <div className="grid grid-cols-2 p-6">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Dimensi (P x L x T)</span>
                    <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">{product.dimensions || "120 x 80 x 75 cm"}</span>
                  </div>
                  <div className="grid grid-cols-2 p-6">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Material Utama</span>
                    <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">{product.material || "Kayu Jati Solid"}</span>
                  </div>
                   <div className="grid grid-cols-2 p-6">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Berat Produk</span>
                    <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">{(product.weight / 1000).toFixed(1)} Kg</span>
                  </div>
                  <div className="grid grid-cols-2 p-6">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Warna Tersedia</span>
                    <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">Natural, Walnut, Dark Brown</span>
                  </div>
               </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8">Panduan Perawatan</h3>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium uppercase tracking-tight opacity-70">
              Bersihkan secara rutin menggunakan kain lembut kering. Hindari paparan sinar matahari langsung untuk menjaga keawetan warna kayu. Gunakan alas untuk benda panas guna menghindari noda permanen.
            </p>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="p-8 bg-zinc-900 rounded-[2.5rem] text-white space-y-6 relative overflow-hidden group">
            <Badge className="bg-white/10 text-white border-none py-1 px-3 text-[8px] font-black uppercase tracking-widest mb-4">Mebelin Care</Badge>
            <h4 className="text-xl font-black italic uppercase leading-none">Garansi <br /> <span className="font-light not-italic text-sm text-zinc-400">Kepuasan 24 Bulan</span></h4>
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-loose">Kami memastikan setiap produk yang keluar dari workshop kami memiliki kualitas terbaik.</p>
            <Button variant="outline" className="w-full rounded-full border-white/20 text-white hover:bg-white hover:text-black font-black text-[9px] h-10 uppercase tracking-widest">Pelajari Selengkapnya</Button>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </div>

          <div className="p-8 border border-zinc-100 rounded-[2.5rem] flex flex-col items-center text-center gap-4">
             <MessageCircle size={32} className="text-zinc-900" />
             <p className="text-[10px] font-black uppercase tracking-widest">Butuh Custom Ukuran?</p>
             <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Hubungi konsultan desain kami untuk produk custom.</p>
             <Button variant="link" className="text-[10px] font-black uppercase tracking-widest p-0 h-auto">Konsultasi Gratis</Button>
          </div>
        </aside>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="pt-20 border-t border-zinc-100">
           <div className="flex items-center justify-between mb-12">
              <h3 className="text-xl font-black uppercase italic tracking-tighter">Produk <span className="font-light not-italic text-zinc-400">Terkait</span></h3>
              <div className="flex gap-2">
                 <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-zinc-100"><ChevronLeft size={16} /></Button>
                 <Button variant="outline" size="icon" className="rounded-full h-10 w-10 border-zinc-100"><ChevronRight size={16} /></Button>
              </div>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <Link key={p.id} href={`/product/${p.id}`} className="group flex flex-col gap-4">
                   <div className="aspect-[4/5] relative rounded-[2rem] overflow-hidden bg-zinc-50 border border-zinc-100 transition-all duration-700 hover:shadow-xl hover:shadow-zinc-200">
                      <Image src={p.images?.[0]?.url || "/placeholder.png"} alt={p.name} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                   </div>
                   <div className="px-2 space-y-1">
                      <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">{p.category?.name}</p>
                      <h4 className="text-xs font-black uppercase tracking-widest line-clamp-1">{p.name}</h4>
                      <p className="text-[10px] font-black tabular-nums">{formatIDR(p.price)}</p>
                   </div>
                </Link>
              ))}
           </div>
        </div>
      )}
    </div>
  );
}
