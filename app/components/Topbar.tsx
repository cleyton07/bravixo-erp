"use client";

import { Bell, ChevronDown, LayoutDashboard } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6">
      
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-500">
          <LayoutDashboard size={20} />
        </div>

        <div className="flex flex-col leading-tight">
          <span className="text-xs uppercase tracking-wide text-slate-400">
            Bravixo ERP
          </span>
          <h1 className="text-sm font-semibold text-white">
            Dashboard
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-slate-400 hover:text-white transition">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-indigo-500" />
        </button>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">Cleyton</p>
            <p className="text-xs text-slate-400">Administrador</p>
          </div>

          <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold text-white">
            CL
          </div>

          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}

