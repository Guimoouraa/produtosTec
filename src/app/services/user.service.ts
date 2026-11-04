import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";

export async function criarUsuario(dados: { name: string; email: string; password: string }) {
  const jaExiste = await prisma.user.findUnique({ where: { email: dados.email } });
  if (jaExiste) throw new Error("E-mail já cadastrado");

  const senhaHash = await hashPassword(dados.password);

  return prisma.user.create({
    data: {
      name: dados.name,
      email: dados.email,
      password: senhaHash,
      role: "USER",
    },
    select: { id: true, name: true, email: true, role: true },
  });
}

export async function autenticar(email: string, senha: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Credenciais inválidas");

  const ok = await verifyPassword(senha, user.password);
  if (!ok) throw new Error("Credenciais inválidas");

  return { id: user.id, name: user.name, email: user.email, role: user.role };
}