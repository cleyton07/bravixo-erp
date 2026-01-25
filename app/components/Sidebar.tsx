"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  Warehouse,
  FileBarChart2,
  Settings,
  ChevronRight,
} from "lucide-react";

/* ===================== MENU DATA ===================== */

const MENU = [
  {
    title: "Principal",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Cadastros",
    items: [
      { label: "Clientes", href: "/clientes", icon: Users },
      { label: "Produtos", href: "/produtos", icon: Package },
      { label: "Usuários", href: "/usuarios", icon: Users },
    ],
  },
  {
    title: "Vendas",
    items: [
      { label: "Pedidos", href: "/pedidos", icon: ShoppingCart },
      { label: "Vendas", href: "/vendas", icon: ShoppingCart },
    ],
  },
  {
    title: "Financeiro",
    items: [
      { label: "Contas a Receber", href: "/contas-receber", icon: DollarSign },
      { label: "Contas a Pagar", href: "/contas-pagar", icon: DollarSign },
      { label: "Fluxo de Caixa", href: "/fluxo-caixa", icon: FileBarChart2 },
    ],
  },
  {
    title: "Estoque",
    items: [
      { label: "Controle de Estoque", href: "/estoque", icon: Warehouse },
      { label: "Movimentações", href: "/movimentacoes", icon: Warehouse },
    ],
  },
  {
    title: "Sistema",
    items: [
      { label: "Relatórios", href: "/relatorios", icon: FileBarChart2 },
      { label: "Configurações", href: "/configuracoes", icon: Settings },
    ],
  },
];

/* ===================== COMPONENT ===================== */

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    MENU.forEach(group => {
      group.items.forEach(item => {
        if (pathname?.startsWith(item.href)) {
          setOpenGroup(group.title);
        }
      });
    });
  }, [pathname]);

  const filteredMenu = useMemo(() => {
    if (!search) return MENU;

    return MENU.map(group => ({
      ...group,
      items: group.items.filter(item =>
        item.label.toLowerCase().includes(search.toLowerCase())
      ),
    })).filter(group => group.items.length > 0);
  }, [search]);

  return (
    <aside
      className={`
        ${collapsed ? "w-20" : "w-72"}
        min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950
        border-r border-slate-800 flex flex-col transition-all duration-300
      `}
    >
      {/* LOGO */}
      <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
        {!collapsed && (
          <div>
            <h1 className="text-xl font-extrabold text-blue-500">
              Bravixo ERP
            </h1>
            <p className="text-xs text-slate-400">
              Gestão Empresarial
            </p>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white text-xs"
        >
          {collapsed ? "▶" : "◀"}
        </button>
      </div>

      {/* SEARCH */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-400">
            <Search size={16} />
            <input
              placeholder="Buscar no menu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm w-full text-slate-200 placeholder:text-slate-500"
            />
          </div>
        </div>
      )}

      {/* MENU */}
      <nav className="flex-1 px-3 py-6 space-y-6 overflow-y-auto text-sm">
        {filteredMenu.map(group => (
          <div key={group.title}>
            {!collapsed && (
              <button
                onClick={() =>
                  setOpenGroup(openGroup === group.title ? null : group.title)
                }
                className="w-full flex items-center justify-between px-3 mb-2 text-xs uppercase tracking-widest text-slate-500 hover:text-white"
              >
                {group.title}
                <ChevronRight
                  size={14}
                  className={`transition ${openGroup === group.title ? "rotate-90" : ""}`}
                />
              </button>
            )}

            {(openGroup === group.title || collapsed) && (
              <ul className="space-y-1">
                {group.items.map(item => {
                  const active = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`
                          flex items-center gap-3 px-3 py-2.5 rounded-lg transition
                          ${active
                            ? "bg-blue-600 text-white shadow"
                            : "text-slate-300 hover:bg-slate-800"}
                        `}
                      >
                        <Icon size={18} />
                        {!collapsed && item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>

      {/* USER */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
              C
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200">
                Cleyton
              </p>
              <p className="text-xs text-slate-400">
                Administrador
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
