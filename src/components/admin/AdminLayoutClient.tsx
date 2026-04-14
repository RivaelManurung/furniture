"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, Settings, Package, 
  Menu, Bell, Search, FolderTree, LogOut
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { signOut } from "next-auth/react";

import { Session } from "next-auth";

export default function AdminLayoutClient({ 
  children,
  session 
}: { 
  children: React.ReactNode,
  session: Session | null
}) {
  const pathname = usePathname();
  const user = session?.user;

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Categories", href: "/admin/categories", icon: FolderTree },
    { name: "Settings", href: "/admin/settings", icon: Settings }
  ];

  const SidebarContent = () => (
    <ScrollArea className="flex-1 w-full">
      <div className="space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/admin");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                isActive ? "bg-gray-100 text-gray-900" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </ScrollArea>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50/50 font-sans antialiased">
      <div className="grid lg:grid-cols-[280px_1fr] h-screen">
        <aside className="hidden border-r bg-white lg:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
              <Link href="/admin" className="flex items-center gap-2 font-bold tracking-tight text-zinc-900 overflow-hidden">
                <Package className="h-6 w-6 text-zinc-900" />
                <span className="text-xl">Mebelin <span className="font-light text-zinc-400">Admin</span></span>
              </Link>
            </div>
            <SidebarContent />
          </div>
        </aside>

        <div className="flex flex-col">
          <header className="flex h-14 items-center justify-between lg:justify-end gap-4 border-b bg-white px-4 lg:h-[60px] lg:px-6">
            <Sheet>
              <SheetTrigger className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 w-9 shrink-0 lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                  <Link href="/admin" className="flex items-center gap-2 font-bold tracking-tight text-zinc-900">
                    <Package className="h-6 w-6 text-zinc-900" />
                    <span>Mebelin <span className="font-light text-zinc-400">Admin</span></span>
                  </Link>
                </div>
                <SidebarContent />
              </SheetContent>
            </Sheet>

            <div className="hidden lg:flex w-full flex-1">
              <form>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                  <Input type="search" placeholder="Search records..." className="w-full appearance-none pl-8 shadow-none md:w-2/3 lg:w-1/3 bg-gray-50" />
                </div>
              </form>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="h-8 w-8 relative text-gray-500 hover:text-gray-900 border-gray-200">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
                <span className="sr-only">Toggle notifications</span>
              </Button>
              
              <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block" />
              
              <DropdownMenu>
                <DropdownMenuTrigger className="focus:outline-none">
                  <Avatar className="h-8 w-8 border border-gray-200">
                    <AvatarImage src={user?.image || ""} alt={user?.name || "Admin"} />
                    <AvatarFallback className="bg-blue-50 text-blue-600 font-bold">
                      {user?.name?.charAt(0).toUpperCase() || "A"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user?.name || "Administrator"}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="p-0">
                    <Link href="/admin/settings" className="flex w-full items-center px-2 py-1.5 capitalize">
                      <Settings className="mr-2 h-4 w-4" /> Profile Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-0">
                    <Link href="/" className="flex w-full items-center px-2 py-1.5 capitalize">
                      <Package className="mr-2 h-4 w-4" /> Back to Store
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="text-red-600 focus:text-red-600 cursor-pointer"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 h-full overflow-auto bg-gray-50/50">
            <div className="w-full">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
