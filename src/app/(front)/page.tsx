import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Truck, ShieldCheck, ArrowRight, TrendingUp, MessageCircle, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

import { getProducts } from "@/app/actions/products";

export default async function HomePage() {
  const productsRes = await getProducts({ limit: 4 });
  const products = productsRes.success && productsRes.data ? productsRes.data.products : [];

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890";
  const getWaLink = (productName: string, productPrice: string) => {
    const text = `Halo Admin Mebelin,\n\nSaya tertarik untuk memesan produk berikut:\n*${productName}*\nHarga: ${productPrice}\n\nApakah stoknya masih tersedia?`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col gap-24 pb-24 bg-white overflow-hidden">
      {/* Hero Section - Apple-esque Minimalist */}
      <section className="relative flex flex-col items-center justify-center pt-20 pb-20 px-4 text-center">
        <div className="mx-auto max-w-4xl space-y-8 relative z-10">
          <Badge variant="outline" className="rounded-full border-zinc-200 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 bg-white">
            Koleksi Terbaru 2026
          </Badge>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-900 leading-[0.9] uppercase italic translate-s-1">
            Modern <span className="text-zinc-300">Living</span> <br /> 
            <span className="text-zinc-200 font-light not-italic">Refined</span> Style
          </h1>
          <p className="mt-8 text-lg text-zinc-500 max-w-xl mx-auto font-medium uppercase tracking-tight leading-relaxed opacity-80">
            Elevasi estetika hunian Anda dengan kurasi furniture eksklusif yang memadukan kenyamanan dan fungsionalitas.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link href="/catalog" className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-zinc-900 text-white px-10 h-14 text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all")}>
              Mulai Belanja
            </Link>
            <Button size="lg" variant="outline" className="rounded-full border-zinc-200 px-10 h-14 text-xs font-bold uppercase tracking-widest hover:bg-zinc-50 transition-all">
              Lihat Katalog
            </Button>
          </div>
        </div>
        
        {/* Background Image Container */}
        <div className="w-full max-w-6xl mx-auto mt-16 px-4">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-zinc-100">
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000" 
              alt="Furniture Hero" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 transition-all duration-1000 hover:grayscale-0 hover:brightness-100 scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Features - Dark/Zinc Modern */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 grid-flow-row border-y border-zinc-100">
          <div className="flex flex-col items-center group py-12 border-x md:border-l border-zinc-100 px-8 text-center bg-white hover:bg-zinc-50 transition-colors">
            <Truck className="h-8 w-8 text-zinc-400 mb-6 transition-transform group-hover:-translate-y-1" />
            <h3 className="font-bold text-zinc-900 text-xs uppercase tracking-widest mb-3">Pengiriman Cepat</h3>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider leading-relaxed">Gratis ongkir untuk seluruh area Jabodetabek.</p>
          </div>
          <div className="flex flex-col items-center group py-12 border-x border-zinc-100 px-8 text-center bg-white hover:bg-zinc-50 transition-colors">
            <ShieldCheck className="h-8 w-8 text-zinc-400 mb-6 transition-transform group-hover:-translate-y-1" />
            <h3 className="font-bold text-zinc-900 text-xs uppercase tracking-widest mb-3">Garansi Premium</h3>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider leading-relaxed">Perlindungan 2 tahun untuk kepuasan investasi Anda.</p>
          </div>
          <div className="flex flex-col items-center group py-12 border-x border-zinc-100 px-8 text-center bg-white hover:bg-zinc-50 transition-colors">
            <TrendingUp className="h-8 w-8 text-zinc-400 mb-6 transition-transform group-hover:-translate-y-1" />
            <h3 className="font-bold text-zinc-900 text-xs uppercase tracking-widest mb-3">Kurasi Eksklusif</h3>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider leading-relaxed">Hanya menghadirkan desain dari desainer interior dunia.</p>
          </div>
        </div>
      </section>

      {/* Recommended Products - White/Minimalist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-end justify-between mb-16 px-2">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">Pilihan Editor</span>
            <h2 className="text-4xl font-black text-zinc-900 uppercase tracking-tighter italic">Signature <span className="font-light not-italic text-zinc-400">Selection</span></h2>
          </div>
          <Link href="/catalog" className={cn(buttonVariants({ variant: "ghost" }), "text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-900 group")}>
            Lihat Semua <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: any) => {
            const primaryImage = product.images?.[0]?.url || "";
            const formattedPrice = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(product.price));
            
            return (
              <Card key={product.id} className="overflow-hidden group hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-700 border-zinc-100 flex flex-col relative bg-white rounded-3xl">
                <Link href={`/product/${product.id}`} className="flex-grow flex flex-col">
                  <div className="relative aspect-[3/4] overflow-hidden bg-zinc-50">
                    {primaryImage && (
                      <img src={primaryImage} alt={product.name} className="absolute inset-0 h-full w-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-[0.5]" />
                    )}
                    {product.isFeatured && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 backdrop-blur-md text-zinc-900 hover:bg-white shadow-sm border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                          Featured
                        </Badge>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em]">Lihat Detail</span>
                    </div>
                  </div>
                  <CardHeader className="p-8 pb-4 flex-grow">
                    <div className="flex flex-col gap-3 h-full">
                      <div className="flex items-center gap-1.5 text-zinc-400">
                        <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
                        <span className="text-[10px] font-bold text-zinc-900 uppercase tracking-widest">4.9</span>
                        <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">(20)</span>
                      </div>
                      <CardTitle className="text-sm font-bold text-zinc-900 line-clamp-2 leading-tight group-hover:text-zinc-500 transition-colors uppercase tracking-widest pt-1">{product.name}</CardTitle>
                      <CardDescription className="font-black text-zinc-900 text-lg mt-auto sm:text-xl py-2 tabular-nums">{formattedPrice}</CardDescription>
                    </div>
                  </CardHeader>
                </Link>
                <CardFooter className="p-8 pt-0">
                  <Link 
                    href={getWaLink(product.name, formattedPrice)} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={cn(
                      buttonVariants({ variant: "outline" }), 
                      "w-full border-zinc-200 hover:bg-zinc-900 hover:text-white rounded-full flex items-center justify-center text-[10px] font-bold uppercase tracking-widest h-12 transition-all active:scale-95"
                    )}
                  >
                    <MessageCircle className="mr-2 h-4 w-4 transition-transform group-hover:rotate-12" /> Pesan via WA
                  </Link>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Gallery Section - Complex Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 italic">Inspirasi Ruang</span>
          <h2 className="text-4xl sm:text-6xl font-black text-zinc-900 uppercase tracking-tighter italic">Gallery <span className="font-light not-italic text-zinc-300">Inspirasi</span></h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
           <div className="rounded-[2.5rem] overflow-hidden bg-zinc-100 md:col-span-2 md:row-span-2 group relative">
             <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800" alt="" className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
           </div>
           <div className="rounded-[2rem] overflow-hidden bg-zinc-100 group relative">
             <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=400" alt="" className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105" />
           </div>
           <div className="rounded-[2rem] overflow-hidden bg-zinc-100 group relative">
             <img src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=400" alt="" className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105" />
           </div>
           <div className="rounded-[2rem] overflow-hidden bg-zinc-100 md:col-span-2 group relative">
             <img src="https://images.unsplash.com/photo-1583847268964-b28dc2f51f92?auto=format&fit=crop&q=80&w=800" alt="" className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-105" />
           </div>
        </div>
      </section>

      {/* Customer Reviews - High End Social Proof */}
      <section className="bg-zinc-50 py-24 sm:py-32 rounded-[4rem] mx-4">
        <div className="mx-auto max-w-7xl px-8">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <div className="space-y-6">
                <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.4em] italic leading-loose">Words from our collectors</h3>
                <p className="text-3xl font-black text-zinc-900 uppercase tracking-tighter italic leading-none">Apa kata <span className="font-light not-italic text-zinc-300">mereka</span> tentang kemewahan furniture kami.</p>
                <div className="pt-8 flex gap-2">
                   <div className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center text-white"><ArrowRight className="h-4 w-4 rotate-180" /></div>
                   <div className="h-10 w-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-400"><ArrowRight className="h-4 w-4" /></div>
                </div>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                 {[
                   { name: "Siti Rahma", role: "Interior Enthusiast", text: "Terpesona dengan kualitas finishing kayu jatinya. Sofanya sangat empuk dan warnanya sangat masuk ke tema minimalis rumah saya." },
                   { name: "Andi Wijaya", role: "Apartment Owner", text: "Proses pemesanan via WA sangat responsif. Pengiriman tepat waktu dan perakitannya sangat profesional." }
                 ].map((rev, i) => (
                   <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-sm space-y-6 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-700">
                      <div className="flex text-amber-400 gap-1"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></div>
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-loose italic">"{rev.text}"</p>
                      <div className="pt-4">
                         <h5 className="font-black text-zinc-900 text-[10px] uppercase tracking-widest">{rev.name}</h5>
                         <span className="text-zinc-400 text-[9px] font-bold uppercase tracking-widest leading-none">{rev.role}</span>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Call to Action - Clean Monochrome */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-zinc-900 rounded-[3rem] p-12 sm:p-20 text-center relative overflow-hidden group shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase italic">Stay <span className="font-light not-italic text-zinc-500">Inspired</span></h2>
            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest leading-relaxed">
              Dapatkan update mingguan mengenai desain interior terbaru dan penawaran eksklusif langsung ke email Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <input 
                type="email" 
                placeholder="EMAIL ANDA" 
                className="flex-1 bg-zinc-800 border-none rounded-full px-8 text-[10px] font-bold tracking-widest text-white placeholder:text-zinc-600 focus:ring-1 focus:ring-zinc-700 h-14" 
              />
              <Button size="lg" className="rounded-full bg-white text-zinc-900 hover:bg-zinc-100 px-10 h-14 text-[10px] font-bold uppercase tracking-widest transition-all">
                Berlangganan
              </Button>
            </div>
          </div>
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-zinc-500/10 rounded-full blur-[140px] translate-x-1/2 translate-y-1/2" />
        </div>
      </section>
    </div>
  );
}
