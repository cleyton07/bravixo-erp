"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  LayoutDashboard,
  Building2,
  Users,
  Shield,
  Package,
  Truck,
  ShoppingCart,
  Receipt,
  DollarSign,
  Wallet,
  Warehouse,
  ArrowLeftRight,
  BarChart3,
  Brain,
  FileText,
  Plug,
  Settings,
  ChevronRight,
} from "lucide-react";

/* ===================== MENU ENTERPRISE ===================== */

const MENU = [
  {
    title: "Principal",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Admin / Multi-Empresa",
    items: [
      { label: "Empresas", href: "/admin/empresas", icon: Building2 },
      { label: "Unidades / Depósitos", href: "/admin/depositos", icon: Warehouse },
      { label: "Usuários", href: "/admin/usuarios", icon: Users },
      { label: "Papéis & Permissões", href: "/admin/permissoes", icon: Shield },
    ],
  },
  {
    title: "Cadastros",
    items: [
      { label: "Clientes", href: "/cadastros/clientes", icon: Users },
      { label: "Fornecedores", href: "/cadastros/fornecedores", icon: Truck },
      { label: "Produtos (SKU)", href: "/cadastros/produtos", icon: Package },
      { label: "Parâmetros por Depósito", href: "/cadastros/parametros", icon: Settings },
    ],
  },
  {
    title: "Vendas",
    items: [
      { label: "Pedidos de Venda", href: "/vendas/pedidos", icon: ShoppingCart },
      { label: "Faturamento", href: "/vendas/faturamento", icon: Receipt },
      { label: "Contas a Receber", href: "/vendas/contas-receber", icon: DollarSign },
    ],
  },
  {
    title: "Compras",
    items: [
      { label: "Pedidos de Compra", href: "/compras/pedidos", icon: ShoppingCart },
      { label: "Entradas de Mercadoria", href: "/compras/entradas", icon: Package },
      { label: "Contas a Pagar", href: "/compras/contas-pagar", icon: DollarSign },
    ],
  },
  {
    title: "Estoque",
    items: [
      { label: "Saldos por Depósito", href: "/estoque/saldos", icon: Warehouse },
      { label: "Movimentações", href: "/estoque/movimentacoes", icon: ArrowLeftRight },
      { label: "Transferências", href: "/estoque/transferencias", icon: ArrowLeftRight },
      { label: "Ajustes", href: "/estoque/ajustes", icon: Package },
    ],
  },
  {
    title: "Financeiro",
    items: [
      { label: "CR / CP", href: "/financeiro/titulos", icon: DollarSign },
      { label: "Baixas", href: "/financeiro/baixas", icon: Wallet },
      { label: "Conciliação", href: "/financeiro/conciliacao", icon: Receipt },
    ],
  },
  {
    title: "Caixa",
    items: [
      { label: "Abrir / Fechar Caixa", href: "/caixa/sessoes", icon: Wallet },
      { label: "Movimentos de Caixa", href: "/caixa/movimentos", icon: DollarSign },
    ],
  },
  {
    title: "BI & Relatórios",
    items: [
      { label: "Fluxo de Caixa", href: "/bi/fluxo-caixa", icon: BarChart3 },
      { label: "Aging CR/CP", href: "/bi/aging", icon: BarChart3 },
      { label: "DRE Simplificada", href: "/bi/dre", icon: BarChart3 },
      { label: "Exportações (CSV/PDF)", href: "/bi/exportacoes", icon: FileText },
    ],
  },
  {
    title: "IA de Estoque",
    items: [
      { label: "Previsão de Demanda", href: "/ia/previsao", icon: Brain },
      { label: "Ponto de Ressuprimento", href: "/ia/ressuprimento", icon: Brain },
      { label: "ABC / XYZ", href: "/ia/abc-xyz", icon: Brain },
      { label: "Anomalias", href: "/ia/anomalias", icon: Brain },
    ],
  },
  {
    title: "Integrações",
    items: [
      { label: "PIX / Boletos", href: "/integracoes/pagamentos", icon: Plug },
      { label: "NF-e", href: "/integracoes/nfe", icon: FileText },
    ],
  },
  {
    title: "Sistema",
    items: [
      { label: "Auditoria & Logs", href: "/sistema/auditoria", icon: Shield },
      { label: "Configurações Gerais", href: "/sistema/configuracoes", icon: Settings },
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
    MENU.forEach(group =>
      group.items.forEach(item => {
        if (pathname?.startsWith(item.href)) {
          setOpenGroup(group.title);
        }
      })
    );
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
    <aside className={`min-h-screen ${collapsed ? "w-20" : "w-80"} bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 border-r border-slate-800 flex flex-col transition-all`}>
      {/* LOGO */}
      <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
        {!collapsed && (
          <div>
            <h1 className="text-xl font-extrabold text-blue-500">Bravixo ERP</h1>
            <p className="text-xs text-slate-400">Enterprise Management</p>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="text-slate-400 hover:text-white text-xs">
          {collapsed ? "▶" : "◀"}
        </button>
      </div>

      {/* SEARCH */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
            <Search size={16} className="text-slate-400" />
            <input
              placeholder="Buscar módulo..."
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
                onClick={() => setOpenGroup(openGroup === group.title ? null : group.title)}
                className="w-full flex items-center justify-between px-3 mb-2 text-xs uppercase tracking-widest text-slate-500 hover:text-white"
              >
                {group.title}
                <ChevronRight size={14} className={`transition ${openGroup === group.title ? "rotate-90" : ""}`} />
              </button>
            )}

            {(openGroup === group.title || collapsed) && (
              <ul className="space-y-1">
                {group.items.map(item => {
                  const Icon = item.icon;
                  const active = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition
                          ${active ? "bg-blue-600 text-white shadow" : "text-slate-300 hover:bg-slate-800"}`}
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
    </aside>
  );
}
