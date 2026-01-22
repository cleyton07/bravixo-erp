export default function Topbar() {
  return (
    <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold">Dashboard</h1>

      <span className="text-sm text-slate-400">
        Olá, <strong className="text-white">Cleyton</strong>
      </span>
    </header>
  );
}
