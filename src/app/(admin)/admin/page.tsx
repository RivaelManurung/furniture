import { getAdminStats, getAdminOrders } from "@/app/actions/admin";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminDashboard() {
  const statsRes = await getAdminStats();
  const ordersRes = await getAdminOrders();

  if (!statsRes.success || !statsRes.data) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold text-red-600">Failed to load admin dashboard</h2>
        <p className="text-muted-foreground">{statsRes.error}</p>
      </div>
    );
  }

  const stats = JSON.parse(JSON.stringify(statsRes.data));
  const recentOrders = ordersRes.success ? JSON.parse(JSON.stringify(ordersRes.data)) : [];

  const formatIDR = (price: number) => 
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);

  const cards = [
    {
      title: "Total Revenue",
      value: formatIDR(stats.totalRevenue),
      description: "Penjualan selesai",
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toString(),
      description: "Pesanan masuk",
      icon: ShoppingCart,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Active Products",
      value: stats.activeProducts.toString(),
      description: "Tampil di katalog",
      icon: Package,
      color: "text-zinc-600",
      bg: "bg-zinc-100",
    },
    {
      title: "Low Stock Alert",
      value: stats.lowStockCount.toString(),
      description: "Butuh restock ( < 5 )",
      icon: AlertTriangle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="flex flex-col gap-10 p-4 md:p-10 min-h-screen bg-white">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black tracking-tighter text-zinc-900 uppercase italic">
          Dashboard <span className="font-light not-italic text-zinc-400">Overview</span>
        </h1>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
           <TrendingUp size={12} /> Real-time Store Analytics
        </p>
      </div>

      {/* Metric Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => (
          <Card key={i} className="border-zinc-100 shadow-sm rounded-[2rem] overflow-hidden group hover:shadow-xl hover:shadow-zinc-100 transition-all duration-500">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{card.title}</span>
              <div className={cn("p-2 rounded-xl transition-colors", card.bg, card.color)}>
                <card.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black tracking-tighter tabular-nums">{card.value}</div>
              <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1 opacity-70">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-7">
        {/* Recent Orders List */}
        <Card className="lg:col-span-4 border-zinc-100 shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between bg-zinc-50/50 border-b border-zinc-100 px-8 py-6">
            <div>
              <CardTitle className="text-lg font-black uppercase tracking-tighter italic">Recent Orders</CardTitle>
              <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">5 Pesanan Terbaru Pelanggan</CardDescription>
            </div>
            <Link href="/admin/orders">
               <Button variant="ghost" size="sm" className="text-[10px] font-black uppercase tracking-widest gap-2">
                 View All <ArrowRight size={12} />
               </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-100">
              {recentOrders.slice(0, 5).map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-6 hover:bg-zinc-50/50 transition-colors">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-zinc-400">{order.orderNumber}</span>
                    <span className="text-xs font-bold uppercase tracking-tight">{order.recipientName}</span>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-right">
                    <span className="text-xs font-black tabular-nums">{formatIDR(Number(order.total))}</span>
                    <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border-zinc-200">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {recentOrders.length === 0 && (
                <div className="p-10 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Belum ada order masuk</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="lg:col-span-3 border-zinc-100 shadow-sm rounded-[2.5rem] overflow-hidden flex flex-col">
          <CardHeader className="bg-zinc-50/50 border-b border-zinc-100 px-8 py-6">
            <CardTitle className="text-lg font-black uppercase tracking-tighter italic">Top Selling</CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Produk Dengan Penjualan Tertinggi</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              {stats.topProducts.map((p: any) => (
                <div key={p.id} className="flex items-center gap-4 group">
                  <div className="h-12 w-12 rounded-2xl bg-zinc-50 border border-zinc-100 shrink-0 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
                     {p.images?.[0] && (
                       <img src={p.images[0].url} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                     )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-black uppercase text-zinc-900 truncate leading-none">{p.name}</p>
                    <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest mt-1.5">{p.category?.name} • {p._count.orderItems} Sold</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black tabular-nums">{formatIDR(Number(p.price))}</p>
                  </div>
                </div>
              ))}
              {stats.topProducts.length === 0 && (
                <div className="text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest py-10 italic">Data penjualan belum tersedia</div>
              )}
            </div>
            
            <Link href="/admin/products" className="mt-auto pt-8 flex">
               <Button className="w-full rounded-full bg-zinc-900 text-white font-black text-[10px] uppercase tracking-widest h-12 gap-2 shadow-xl shadow-zinc-200">
                 Manage Inventory <ArrowUpRight size={14} />
               </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
