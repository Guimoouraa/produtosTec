"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [erro, setErro] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const data = await res.json();
      setErro(data.error);
      return;
    }
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <form onSubmit={onSubmit} className="w-full max-w-md p-8 space-y-4 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 text-center">Entrar</h1>

        {erro && <p className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{erro}</p>}

        <input
          type="email"
          placeholder="E-mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded font-semibold transition">
          Entrar
        </button>

        <p className="text-sm text-center text-gray-600">
          Não tem conta? <Link href="/register" className="text-blue-600 hover:underline">Cadastrar</Link>
        </p>
      </form>
    </div>
  );
}