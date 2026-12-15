import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

const ROTAS_POR_NIVEL: Record<string, string[]> = {
  "/admin": ["ADMIN"],
};

const ROTAS_PRIVADAS = ["/dashboard", "/admin"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value;

  const precisaLogin = ROTAS_PRIVADAS.some((r) => pathname.startsWith(r));
  if (!precisaLogin) return NextResponse.next();

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const payload = await verifyToken(token);

    for (const [rota, niveis] of Object.entries(ROTAS_POR_NIVEL)) {
      if (pathname.startsWith(rota) && !niveis.includes(payload.role)) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};