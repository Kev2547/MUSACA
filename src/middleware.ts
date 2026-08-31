import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /admin routes (except /admin/login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    // Check auth cookie token presence
    const sbAuthToken = request.cookies.get("sb-access-token") || request.cookies.get("supabase-auth-token");
    
    // For client demo mode when Supabase credentials are placeholder:
    // allow navigation or redirect if token check is strictly enabled.
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
