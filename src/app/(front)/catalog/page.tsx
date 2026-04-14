"use client";

import { useState, useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Star, 
  MessageCircle, 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronLeft,
  LayoutGrid,
  List,
  Sparkles,
  Inbox,
  Loader2,
  Heart
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getProducts } from "@/app/actions/products";
import { createOrder } from "@/app/actions/orders";
import { useWishlist } from "@/store/useWishlist";

const categories = [
  "Semua Furniture",
  "Kursi & Sofa",
  "Meja",
  "Lemari & Penyimpanan",
  "Tempat Tidur",
  "Dekorasi",
  "Kantor"
];

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua Furniture");
  const [sortBy, setSortBy] = useState("default");
  const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isProcessingOrder, setIsProcessingOrder] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const LIMIT = 12;

  const { toggleItem: toggleWishlist, isInWishlist } = useWishlist();

  const formatIDR = (price: any) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(price));
  
  const handleOrder = async (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    setIsProcessingOrder(product.id);
    
    // Create lead in DB
    const res = await createOrder({
      recipientName: "Lead from Catalog",
      phone: "Inquiry",
      address: "Catalog",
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
      // Fallback manual link if something fails
      const formattedPrice = formatIDR(product.price);
      const orderRef = res.success ? ` [Ref: ${res.data?.orderNumber}]` : "";
      const text = `Halo Admin Mebelin,\n\nSaya tertarik untuk memesan produk berikut:\n*${product.name}*${orderRef}\nHarga: ${formattedPrice}\n\nApakah stoknya masih tersedia?`;
      const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890";
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, "_blank");
    }
    setIsProcessingOrder(null);
  };

  const fetchProducts = async (isNewSearch = false) => {
    setLoading(true);
    const currentPage = isNewSearch ? 1 : page;
    const res = await getProducts({
      query: searchQuery,
      category: selectedCategory,
      sortBy: sortBy,
      minPrice: minPrice,
      maxPrice: maxPrice,
      limit: LIMIT,
      offset: (currentPage - 1) * LIMIT
    });

    if (res.success && res.data) {
      if (isNewSearch) {
        setProducts(res.data.products);
      } else {
        setProducts(prev => [...prev, ...res.data.products]);
      }
      setHasMore(res.data.products.length === LIMIT);
    }
    setLoading(false);
  };

  useEffect(() => {
    setPage(1);
    fetchProducts(true);
  }, [searchQuery, selectedCategory, sortBy]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    // Triggered by effect or manual call? Let's call it manually
    setLoading(true);
    getProducts({
      query: searchQuery,
      category: selectedCategory,
      sortBy: sortBy,
      minPrice: minPrice,
      maxPrice: maxPrice,
      limit: LIMIT,
      offset: page * LIMIT
    }).then(res => {
      if (res.success && res.data) {
        setProducts(prev => [...prev, ...res.data.products]);
        setHasMore(res.data.products.length === LIMIT);
      }
      setLoading(false);
    });
  };

  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white min-h-screen flex flex-col gap-12">
      
      {/* Page Header */}
      <div className="flex flex-col gap-3 max-w-2xl">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">Eksplorasi Katalog</span>
        <h1 className="text-5xl font-black text-zinc-900 tracking-tighter uppercase italic leading-[0.9]">
          The <span className="font-light not-italic text-zinc-300">Complete</span> <br /> Collection
        </h1>
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-tight leading-relaxed mt-2 opacity-80">
          Kurasi perabotan terbaik untuk mewujudkan konsep interior idaman Anda.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-50 p-3 rounded-[2rem] border border-zinc-100 shadow-sm sticky top-24 z-30">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input 
            placeholder="CARI PRODUK..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 bg-white border-zinc-200 rounded-full focus:ring-zinc-900/5 focus:border-zinc-900 transition-all text-[10px] font-bold tracking-widest uppercase" 
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select 
            className="h-12 rounded-full border border-zinc-200 bg-white px-6 text-[10px] font-bold uppercase tracking-widest text-zinc-900 outline-none focus:border-zinc-900 transition-all cursor-pointer"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">URUTKAN: TERBARU</option>
            <option value="price-asc">HARGA: RENDAH KE TINGGI</option>
            <option value="price-desc">HARGA: TINGGI KE RENDAH</option>
            <option value="rating-desc">POPULER</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 gap-10">
          <div>
            <h3 className="text-[10px] font-black text-zinc-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              <Filter className="w-3 h-3" /> Kategori
            </h3>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-2xl text-[10px] uppercase tracking-widest transition-all text-left font-black",
                    selectedCategory === cat 
                      ? "bg-zinc-900 text-white shadow-xl shadow-zinc-200" 
                      : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
                  )}
                >
                  {cat}
                  {selectedCategory === cat && <ChevronRight className="h-3 w-3 opacity-50" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black text-zinc-900 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
              Rp Filter Harga
            </h3>
            <div className="space-y-4 px-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 space-y-1">
                  <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Min</span>
                  <Input 
                    type="number" 
                    placeholder="0"
                    className="h-9 text-[10px] font-bold rounded-lg"
                    onChange={(e) => setMinPrice(Number(e.target.value) || undefined)}
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Max</span>
                  <Input 
                    type="number" 
                    placeholder="Juta"
                    className="h-9 text-[10px] font-bold rounded-lg"
                    onChange={(e) => setMaxPrice(Number(e.target.value) || undefined)}
                  />
                </div>
              </div>
              <p className="text-[8px] text-zinc-400 font-medium leading-relaxed">Gunakan filter untuk menemukan produk sesuai budget Anda.</p>
            </div>
          </div>

          <div className="p-8 bg-zinc-900 rounded-[2.5rem] text-white relative overflow-hidden group shadow-2xl">
            <div className="relative z-10 space-y-4">
              <div className="bg-white/10 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-black text-lg uppercase tracking-tighter italic leading-none">Flash <br /> <span className="text-zinc-500 font-light not-italic text-sm">Sale 2026</span></h4>
              <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest leading-loose">Diskon 50% untuk koleksi Sofa Minimalis.</p>
              <Button size="sm" className="bg-white text-zinc-900 hover:bg-zinc-100 w-full rounded-full font-black text-[9px] uppercase tracking-widest h-10">
                BELI SEKARANG
              </Button>
            </div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-8 min-h-[500px]">
          <div className="flex items-center justify-between px-2">
            <p className="text-[10px] text-zinc-400 font-black uppercase tracking-[0.2em] flex items-center gap-2">
              Result: <span className="text-zinc-900">{loading ? "..." : products.length} ITEMS</span>
              {loading && <Loader2 className="w-3 h-3 animate-spin text-zinc-400" />}
            </p>
            <div className="flex items-center gap-1.5 p-1 bg-zinc-50 border border-zinc-100 rounded-xl">
              <Button variant="ghost" size="icon" className="h-9 w-9 bg-white shadow-sm rounded-lg text-zinc-900"><LayoutGrid size={14} /></Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 text-zinc-300 hover:text-zinc-900"><List size={14} /></Button>
            </div>
          </div>

          {!loading && products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                {products.map(product => (
                  <Card key={product.id} className="overflow-hidden group hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-700 border-zinc-100 bg-white flex flex-col rounded-[2rem]">
                    <Link href={`/product/${product.id}`} className="flex-grow flex flex-col">
                      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-50">
                        <img src={product.images?.[0]?.url || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600"} alt={product.name} className="absolute inset-0 h-full w-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-[0.5]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      </div>
                      <CardHeader className="p-8 pb-4 flex-grow">
                        <div className="flex flex-col gap-3 h-full">
                          <div className="flex items-center justify-between w-full">
                            <p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">{product.category?.name || "Uncategorized"}</p>
                            <div className="flex items-center gap-1.5">
                              <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
                              <span className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">5.0</span>
                            </div>
                          </div>
                          
                          <CardTitle className="text-sm font-bold text-zinc-900 line-clamp-2 leading-tight group-hover:text-zinc-500 transition-colors uppercase tracking-widest pt-1">
                            {product.name}
                          </CardTitle>
                          
                          <CardDescription className="font-black text-zinc-900 text-xl mt-auto pt-4 tabular-nums italic tracking-tighter">
                            {formatIDR(product.price)}
                          </CardDescription>
                        </div>
                      </CardHeader>
                    </Link>
    
                    <CardFooter className="p-8 pt-0 flex gap-3">
                      <button 
                        onClick={(e) => handleOrder(e, product)}
                        disabled={isProcessingOrder === product.id}
                        className={cn(
                          buttonVariants({ variant: "outline" }), 
                          "flex-1 border-zinc-200 hover:bg-zinc-900 hover:text-white rounded-full flex items-center justify-center text-[9px] font-black uppercase tracking-widest h-12 transition-all active:scale-95 group/btn"
                        )}
                      >
                        {isProcessingOrder === product.id ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <MessageCircle className="mr-2 h-4 w-4 text-[#25D366] transition-transform group-hover/btn:rotate-12" /> 
                        )}
                        TANYA PRODUK
                      </button>
                      <Button 
                        variant="outline" 
                        size="icon" 
                        onClick={(e) => {
                          e.preventDefault();
                          toggleWishlist({
                            id: product.id,
                            name: product.name,
                            price: Number(product.price),
                            image: product.images?.[0]?.url || "",
                            slug: product.slug
                          });
                        }}
                        className={cn(
                          "h-12 w-12 rounded-full border-zinc-200 transition-all",
                          isInWishlist(product.id) ? "bg-red-50 text-red-500 border-red-100" : "hover:bg-zinc-50"
                        )}
                      >
                        <Heart className={cn("h-4 w-4", isInWishlist(product.id) && "fill-current")} />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              {hasMore && (
                <div className="flex justify-center pt-16">
                  <Button 
                    onClick={loadMore} 
                    disabled={loading}
                    variant="outline"
                    className="rounded-full px-12 h-14 text-xs font-bold uppercase tracking-widest border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all shadow-lg shadow-zinc-100"
                  >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Tampilkan Lebih Banyak"}
                  </Button>
                </div>
              )}
            </>
          ) : !loading && (
            <div className="flex flex-col items-center justify-center py-20 bg-zinc-50 rounded-[3rem] border border-zinc-100 gap-6">
               <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center text-zinc-200 shadow-sm border border-zinc-100">
                 <Inbox size={40} />
               </div>
               <div className="text-center">
                 <h3 className="text-xl font-black text-zinc-900 uppercase italic tracking-tighter">No Products Found</h3>
                 <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-2">Coba gunakan kata kunci lain atau ubah kategori filter.</p>
               </div>
               <Button 
                variant="outline" 
                onClick={() => {setSearchQuery(""); setSelectedCategory("Semua Furniture");}}
                className="rounded-full px-8 text-[10px] font-black uppercase tracking-widest border-zinc-200"
               >
                 RESET FILTER
               </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}