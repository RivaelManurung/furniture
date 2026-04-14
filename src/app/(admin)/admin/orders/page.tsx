import { getAdminOrders } from "@/app/actions/admin";
import { OrderListClient } from "./OrderListClient";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default async function OrdersPage() {
  const orders = await getAdminOrders();

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8 bg-white min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-zinc-900 uppercase italic leading-none">
            Orders <span className="font-light not-italic text-zinc-400">& Management</span>
          </h1>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mt-3">
            Pantau dan kelola seluruh pesanan masuk dari pelanggan Anda.
          </p>
        </div>
      </div>

      <OrderListClient initialOrders={JSON.parse(JSON.stringify(orders))} />
    </div>
  );
}

