import { NextRequest, NextResponse } from "next/server";
import { criarUsuario } from "@/services/user.service";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Preencha todos os campos" }, { status: 400 });
    }

    const user = await criarUsuario({ name, email, password });
    return NextResponse.json(user, { status: 201 });
    
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}