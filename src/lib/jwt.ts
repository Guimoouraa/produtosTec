// src/lib/jwt.ts
import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export type TokenPayload = {
  sub: number;
  role: "USER" | "MODERATOR" | "ADMIN";
};

// Função assíncrona para criar o token
export async function signToken(payload: TokenPayload) {
  return await new SignJWT({ role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub.toString())
    .setExpirationTime("7d")
    .sign(secret);
}

// Função assíncrona para verificar o token
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return {
      sub: Number(payload.sub),
      role: payload.role,
    } as TokenPayload;
  } catch (error) {
    throw new Error("Token inválido");
  }
}