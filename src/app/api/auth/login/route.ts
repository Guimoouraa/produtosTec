import { NextRequest, NextResponse } from "next/server";
import { autenticar } from "@/services/user.service";
import { signToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    const user = await autenticar(email, password);
    const token = await signToken({ sub: user.id, role: user.role });

    const res = NextResponse.json({ user });
    
    // Cria o cookie seguro com o token
    res.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      path: "/",
    });
    
    return res;
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}