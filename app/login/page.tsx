"use client";

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-900 text-white">
      <div className="w-full max-w-sm bg-zinc-800 p-6 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Bravixo ERP
        </h1>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/dashboard");
          }}
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-zinc-700 outline-none focus:ring-2 focus:ring-blue-600"
          />

          <input
            type="password"
            placeholder="Senha"
            className="w-full p-3 rounded bg-zinc-700 outline-none focus:ring-2 focus:ring-blue-600"
          />

          <button
            type="submit"
            className="w-full py-3 rounded bg-blue-600 hover:bg-blue-700 transition"
          >
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}

