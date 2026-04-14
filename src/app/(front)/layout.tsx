import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, User, Heart } from "lucide-react";
import Link from "next/link";
import { auth } from "@/auth";
import { UserMenu } from "@/components/UserMenu";

export default async function FrontLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans antialiased">
      {/* Dynamic Grid Background Pattern (Subtle) */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <header className="bg-white/70 backdrop-blur-xl sticky top-0 z-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-12">
              <Link href="/" className="text-2xl font-black tracking-tighter text-zinc-900 uppercase">
                Mebelin<span className="text-zinc-400">.</span>
              </Link>
              <nav className="hidden lg:flex gap-8">
                <Link href="/catalog" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors">Katalog</Link>
                <Link href="/about" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors">Tentang Kami</Link>
                <Link href="/faq" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors">FAQ</Link>
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:flex relative items-center group">
                <Search className="absolute left-3 h-4 w-4 text-zinc-400 group-focus-within:text-zinc-900 transition-colors" />
                <Input 
                  type="search" 
                  placeholder="Cari furniture..." 
                  className="w-40 md:w-64 pl-10 h-10 bg-zinc-100/50 border-transparent focus:bg-white focus:border-zinc-200 rounded-full text-sm transition-all" 
                />
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2">
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-100">
                  <Heart className="h-5 w-5 text-zinc-600" />
                </Button>
                <div className="h-6 w-px bg-zinc-200 mx-1 hidden sm:block" />
                <Button variant="ghost" size="icon" className="lg:hidden rounded-full hover:bg-zinc-100">
                  <Menu className="h-5 w-5" />
                </Button>
                
                {session?.user ? (
                  <UserMenu user={session.user} />
                ) : (
                  <Link href="/login" className="hidden sm:flex">
                    <Button variant="outline" className="rounded-full gap-2 border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all text-xs font-bold uppercase tracking-wider h-10">
                      <User className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 relative">{children}</main>

      <footer className="bg-zinc-50 border-t border-zinc-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
            <div className="space-y-6">
              <h3 className="text-xl font-black tracking-tighter text-zinc-900 uppercase">Mebelin<span className="text-zinc-400">.</span></h3>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-xs uppercase tracking-tight font-medium opacity-80">
                Menciptakan harmoni dan kemewahan dalam setiap sudut hunian modern Anda.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-6">Navigasi</h4>
              <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <li><Link href="/catalog" className="hover:text-zinc-900 transition-colors">Semua Produk</Link></li>
                <li><Link href="/promo" className="hover:text-zinc-900 transition-colors">Penawaran Eksklusif</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-6">Dukungan</h4>
              <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Kontak & FAQ</a></li>
                <li><a href="#" className="hover:text-zinc-900 transition-colors">Kebijakan Pengiriman</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-900 mb-6">Hubungi Kami</h4>
              <div className="space-y-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 leading-loose">
                <p>WhatsApp: +{process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890"}</p>
                <p>Email: hello@mebelin.com</p>
                <p>Jakarta, Indonesia</p>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            <p>© 2026 Mebelin Interior. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-zinc-900 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

