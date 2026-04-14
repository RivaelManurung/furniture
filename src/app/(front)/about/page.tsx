import { Badge } from "@/components/ui/badge";
import { 
  History, 
  Award, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Armchair,
  TreeDeciduous,
  Hammer
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-24 pb-24 bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <Badge variant="outline" className="rounded-full border-zinc-200 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">
                Our Story
              </Badge>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-900 leading-[0.85] uppercase italic">
                Artisanal <br /> 
                <span className="font-light not-italic text-zinc-300">Heritage</span>
              </h1>
              <p className="text-lg text-zinc-500 max-w-xl font-medium uppercase tracking-tight leading-relaxed opacity-80">
                Sejak 2010, Mebelin telah menjadi jembatan antara kerajinan tangan tradisional Indonesia dan estetika modernitas dunia.
              </p>
            </div>
            <div className="flex-1 relative">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl skew-x-1 group">
                <img 
                  src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=1000" 
                  alt="Crafting Process" 
                  className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-zinc-900/20" />
              </div>
              {/* Stats Overlay */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-xl border border-zinc-100 hidden md:block">
                 <div className="flex flex-col gap-1">
                   <span className="text-3xl font-black text-zinc-900 uppercase italic">15+</span>
                   <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest text-nowrap">Years of Excellence</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Complex Layout */}
      <section className="bg-zinc-900 py-24 sm:py-32 rounded-[4rem] mx-4">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-6">
              <h2 className="text-xs font-black text-zinc-500 uppercase tracking-[0.4em] mb-4">Core Philosophy</h2>
              <p className="text-3xl sm:text-4xl font-black text-white tracking-tighter uppercase italic leading-tight">
                Kami tidak hanya membuat furnitur. Kami menciptakan <span className="text-zinc-600 font-light not-italic">warisan peradaban</span> untuk hunian Anda.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <TreeDeciduous className="h-6 w-6 text-zinc-400" />
                <h4 className="font-bold text-white text-xs uppercase tracking-widest">Sustainability</h4>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-relaxed">
                   Setiap kayu diambil dari perkebunan yang tersertifikasi secara legal dan berkelanjutan.
                </p>
              </div>
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <Hammer className="h-6 w-6 text-zinc-400" />
                <h4 className="font-bold text-white text-xs uppercase tracking-widest">Master Craftsmanship</h4>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-relaxed">
                   Dikerjakan oleh tangan-tangan pengrajin lokal berbakat dengan standar kualitas ekspor.
                </p>
              </div>
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <Award className="h-6 w-6 text-zinc-400" />
                <h4 className="font-bold text-white text-xs uppercase tracking-widest">Iconic Design</h4>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-relaxed">
                   Memadukan kenyamanan ergonomis dengan bentuk yang akan tetap relevan selama puluhan tahun.
                </p>
              </div>
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <Users className="h-6 w-6 text-zinc-400" />
                <h4 className="font-bold text-white text-xs uppercase tracking-widest">Community</h4>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider leading-relaxed">
                   Memberdayakan komunitas pengrajin lokal untuk terus berkembang di dunia global.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Complex Visual */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 italic">The Method</span>
          <h2 className="text-4xl sm:text-6xl font-black text-zinc-900 uppercase tracking-tighter italic">Process of <span className="font-light not-italic text-zinc-300">Creation</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           {[
             { title: "Sourcing", desc: "Pemilihan kayu dari hutan legal.", img: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=400" },
             { title: "Treatment", desc: "Pengawetan kayu alami.", img: "https://images.unsplash.com/photo-1541535881962-3bb380b08458?auto=format&fit=crop&q=80&w=400" },
             { title: "Crafting", desc: "Pengerjaan detail manual.", img: "https://images.unsplash.com/photo-1622322062635-43093952baae?auto=format&fit=crop&q=80&w=400" },
             { title: "Assembly", desc: "Pengecekan kualitas akhir.", img: "https://images.unsplash.com/photo-1616137422495-1e9e47e217c2?auto=format&fit=crop&q=80&w=400" },
           ].map((step, i) => (
             <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-zinc-100">
               <img src={step.img} alt={step.title} className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
               <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-zinc-900/80 to-transparent">
                  <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2 block italic">Step 0{i+1}</span>
                  <h4 className="text-lg font-black text-white uppercase tracking-tighter italic mb-1">{step.title}</h4>
                  <p className="text-[10px] text-zinc-300 font-medium uppercase tracking-widest leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">{step.desc}</p>
               </div>
             </div>
           ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-5xl px-4">
        <div className="bg-zinc-50 border border-zinc-100 p-12 sm:p-20 text-center rounded-[3rem] space-y-8 relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl font-black text-zinc-900 uppercase tracking-tighter italic leading-none">Siap menghadirkan <br /> <span className="font-light not-italic text-zinc-300">Mebelin</span> di rumah Anda?</h2>
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest max-w-md mx-auto leading-relaxed">
              Konsultasikan kebutuhan desain interior Anda secara gratis dengan tim ahli kami hari ini.
            </p>
            <div className="pt-4">
               <Link href="/catalog" className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-zinc-900 text-white px-12 h-14 text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:scale-105 shadow-xl shadow-zinc-200")}>
                Jelajahi Katalog <ArrowRight className="ml-2 h-4 w-4" />
               </Link>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 p-20 opacity-10">
             <Armchair size={200} className="text-zinc-900 rotate-12" />
          </div>
        </div>
      </section>
    </div>
  );
}
