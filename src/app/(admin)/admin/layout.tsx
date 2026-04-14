import AdminLayoutClient from '@/components/admin/AdminLayoutClient';
import { auth } from "@/auth";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return <AdminLayoutClient session={session}>{children}</AdminLayoutClient>;
}
