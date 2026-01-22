import Link from "next/link";

import Image from "next/image";
<Image
  className="dark:invert"
  src="/next.svg"
  alt="Next.js logo"
  width={100}
  height={20}
  priority
/>


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-900 text-white">
      <h1 className="text-4xl font-bold mb-4">
        Bravixo ERP 🚀
      </h1>

      <p className="text-zinc-400 mb-6">
        Sistema de gestão empresarial
      </p>

      <Link
  href="/login"
  className="px-6 py-3 rounded bg-blue-600 hover:bg-blue-700 transition text-white"
>
  Acessar sistema
</Link>

    </main>
  )
}


