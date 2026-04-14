import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Search, 
  HelpCircle, 
  Plus, 
  Minus,
  Truck,
  CreditCard,
  ShieldCheck,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const faqs = [
  {
    category: "Pemesanan",
    questions: [
      { q: "Bagaimana cara memesan furniture di Mebelin?", a: "Caranya sangat mudah! Anda cukup memilih produk di katalog, lalu klik tombol 'Pesan via WhatsApp'. Tim kami akan memandu Anda mulai dari pengecekan stok, pemilihan kain/finishing, hingga proses pengiriman." },
      { q: "Apakah saya bisa memesan custom ukuran?", a: "Tentu. Sebagai butik furniture, kami menerima pesanan custom ukuran untuk sebagian besar koleksi kami. Informasikan detail ukuran yang Anda butuhkan saat berkonsultasi via WA." }
    ]
  },
  {
    category: "Pengiriman & Perakitan",
    questions: [
      { q: "Berapa lama estimasi pengiriman?", a: "Untuk barang Ready Stock, pengiriman Jabodetabek dilakukan dalam 3-5 hari kerja. Untuk sistem Pre-Order (PO), estimasi pengerjaan adalah 14-21 hari kerja tergantung kompleksitas desain." },
      { q: "Apakah ada biaya perakitan?", a: "Tidak. Seluruh produk Mebelin sudah termasuk biaya perakitan oleh tim ahli kami langsung di lokasi hunian Anda (khusus area cakupan pengiriman)." }
    ]
  },
  {
    category: "Pembayaran & Garansi",
    questions: [
      { q: "Apa saja metode pembayaran yang tersedia?", a: "Kami menerima transfer bank melalui Virtual Account atau Bank Transfer manual (BCA/Mandiri). Untuk pesanan custom/PO, diperlukan DP minimal 50% di muka." },
      { q: "Bagaimana kebijakan garansi produk?", a: "Semua furniture rangka kayu kami bergaransi 2 tahun untuk konstruksi. Jika terjadi keretakan struktural atau kerusakan bukan karena pemakaian luar, tim kami akan melakukan perbaikan atau penggantian." }
    ]
  }
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 bg-white min-h-screen">
      {/* Header */}
      <div className="flex flex-col items-center text-center space-y-6 mb-24 max-w-3xl mx-auto">
        <Badge variant="outline" className="rounded-full border-zinc-200 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
          Support Center
        </Badge>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-zinc-900 uppercase italic leading-none">
          Frequently <br /> <span className="font-light not-italic text-zinc-300">Asked Questions</span>
        </h1>
        <p className="text-zinc-500 text-sm font-medium uppercase tracking-tight leading-relaxed opacity-80 pt-4">
          Segala hal yang perlu Anda ketahui tentang kemewahan furniture Mebelin dan proses pemesanan eksklusif kami.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        {/* Left: How it Works Visually */}
        <div className="lg:col-span-5 space-y-12">
           <div className="space-y-4">
              <h3 className="text-xs font-black text-zinc-900 uppercase tracking-[0.3em] italic">The WA Process</h3>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest leading-loose">
                Proses pemesanan kami dirancang untuk personalisasi maksimal melalui konsultasi WhatsApp.
              </p>
           </div>
           
           <div className="space-y-12 relative">
             <div className="absolute left-6 top-4 bottom-4 w-px bg-zinc-100 hidden sm:block" />
             
             {[
               { icon: <Search />, title: "Explore Catalog", desc: "Pilih produk favorit Anda dari koleksi eksklusif kami." },
               { icon: <MessageCircle />, title: "Consultation", desc: "Klik tombol WA untuk konsultasi stok & spesifikasi." },
               { icon: <CreditCard />, title: "Payment", desc: "Melakukan pembayaran aman via Transfer Bank." },
               { icon: <Truck />, title: "Fast Delivery", desc: "Duduk santai, tim kami akan mengirim dan merakit." }
             ].map((step, i) => (
               <div key={i} className="flex gap-8 group relative z-10">
                 <div className="h-12 w-12 shrink-0 rounded-[1.2rem] bg-zinc-900 text-white flex items-center justify-center shadow-lg shadow-zinc-200 group-hover:scale-110 transition-transform">
                   {step.icon}
                 </div>
                 <div className="space-y-1 pt-1">
                   <h4 className="font-black text-zinc-900 text-xs uppercase tracking-tighter italic">{step.title}</h4>
                   <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">{step.desc}</p>
                 </div>
               </div>
             ))}
           </div>

           <div className="p-10 bg-zinc-50 rounded-[3rem] border border-zinc-100 space-y-6">
              <ShieldCheck className="h-10 w-10 text-zinc-900" />
              <h4 className="text-xl font-black text-zinc-900 uppercase italic tracking-tighter leading-none">Belanja Tanpa <br /> <span className="font-light not-italic text-zinc-300">Rasa Khawatir</span></h4>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-loose">Setiap transaksi didokumentasikan dengan invoice resmi dan konfirmasi pengiriman real-time.</p>
           </div>
        </div>

        {/* Right: FAQ Accordions */}
        <div className="lg:col-span-7 space-y-16">
           {faqs.map((group, idx) => (
             <div key={idx} className="space-y-8">
                <h3 className="text-xs font-black text-zinc-900 uppercase tracking-[0.3em] pb-4 border-b border-zinc-100 italic">
                   {group.category}
                </h3>
                <div className="space-y-6">
                   {group.questions.map((q, qIdx) => (
                     <div key={qIdx} className="group p-8 rounded-[2rem] bg-white border border-zinc-100 hover:border-zinc-900 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500">
                        <div className="flex items-center justify-between mb-4">
                           <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight italic">{q.q}</h4>
                           <Plus className="h-4 w-4 text-zinc-300 group-hover:text-zinc-900 transition-colors" />
                        </div>
                        <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-widest leading-loose opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-40 transition-all duration-700 pt-2">
                           {q.a}
                        </p>
                     </div>
                   ))}
                </div>
             </div>
           ))}

           {/* Still have questions? */}
           <div className="pt-12 text-center">
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-6 italic">Masih punya pertanyaan lainnya?</p>
             <Link href="https://wa.me/6281234567890" target="_blank" className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-zinc-900 text-white px-12 h-16 text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 shadow-2xl shadow-zinc-200")}>
               Hubungi Customer Service <ArrowRight className="ml-2 h-4 w-4" />
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
