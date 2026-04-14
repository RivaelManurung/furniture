import type { NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  // @ts-expect-error: Next.js 16 Proxy migration requirement
  proxy: true,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const role = (auth?.user as any)?.role
      const isOnAdmin = nextUrl.pathname.startsWith('/admin')
      
      if (isOnAdmin) {
        if (isLoggedIn && role === "ADMIN") return true
        if (isLoggedIn && role !== "ADMIN") {
           return Response.redirect(new URL('/', nextUrl)) // Redirect non-admins to home
        }
        return false // Redirect unauthenticated users to login page
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        if (token.sub) {
          session.user.id = token.sub
        }
        if (token.role) {
          session.user.role = token.role as any
        }
      }
      return session
    },
  },
  providers: [
    // We add an empty array here and will populate it in auth.ts
    // to avoid prisma edge issues in middleware
    Credentials({}), 
  ], 
} satisfies NextAuthConfig
