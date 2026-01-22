// import Link from "next/link";

// export default function Sidebar() {
//   return (
//     <aside className="w-72 min-h-screen bg-gradient-to-b from-slate-950 to-blue-950 border-r border-slate-800 flex flex-col">
//       {/* LOGO */}
//       <div className="p-6 border-b border-slate-800">
//         <h1 className="text-2xl font-bold text-blue-500">
//           Bravixo ERP
//         </h1>
//         <p className="text-xs text-slate-400">
//           Sistema de gestão empresarial
//         </p>
//       </div>

//       {/* MENU */}
//       <nav className="flex-1 p-4 space-y-6 text-sm overflow-y-auto">
//         <MenuSection title="Principal">
//           <MenuItem href="/dashboard" label="Dashboard" />
//         </MenuSection>

//         <MenuSection title="Cadastros">
//           <MenuItem href="/clientes" label="Clientes" />
//           <MenuItem href="/fornecedores" label="Fornecedores" />
//           <MenuItem href="/produtos" label="Produtos" />
//           <MenuItem href="/usuarios" label="Usuários" />
//         </MenuSection>

//         <MenuSection title="Vendas">
//           <MenuItem href="/pedidos" label="Pedidos" />
//           <MenuItem href="/orcamentos" label="Orçamentos" />
//           <MenuItem href="/vendas" label="Vendas" />
//         </MenuSection>

//         <MenuSection title="Financeiro">
//           <MenuItem href="/contas-receber" label="Contas a Receber" />
//           <MenuItem href="/contas-pagar" label="Contas a Pagar" />
//           <MenuItem href="/fluxo-caixa" label="Fluxo de Caixa" />
//         </MenuSection>

//         <MenuSection title="Estoque">
//           <MenuItem href="/estoque" label="Controle de Estoque" />
//           <MenuItem href="/movimentacoes" label="Movimentações" />
//         </MenuSection>

//         <MenuSection title="Sistema">
//           <MenuItem href="/relatorios" label="Relatórios" />
//           <MenuItem href="/configuracoes" label="Configurações" />
//         </MenuSection>
//       </nav>

//       {/* USUÁRIO */}
//       <div className="p-4 border-t border-slate-800">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
//             C
//           </div>
//           <div>
//             <p className="text-sm font-medium text-slate-200">
//               Cleyton
//             </p>
//             <p className="text-xs text-slate-400">
//               Administrador
//             </p>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }

// /* ===== COMPONENTES ===== */

// function MenuSection({
//   title,
//   children,
// }: {
//   title: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div>
//       <p className="px-3 mb-2 text-xs uppercase tracking-wide text-slate-500">
//         {title}
//       </p>
//       <ul className="space-y-1">{children}</ul>
//     </div>
//   );
// }

// function MenuItem({
//   href,
//   label,
// }: {
//   href: string;
//   label: string;
// }) {
//   return (
//     <li>
//       <Link
//         href={href}
//         className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-blue-600 hover:text-white transition-all"
//       >
//         {/* ÍCONE (placeholder profissional) */}
//         <span className="w-2 h-2 rounded-full bg-blue-500 opacity-70" />
//         {label}
//       </Link>
//     </li>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // abre submenu automaticamente conforme rota
  useEffect(() => {
    if (!pathname) return;

    if (pathname.startsWith("/clientes") || pathname.startsWith("/produtos")) {
      setOpenMenu("cadastros");
    } else if (pathname.startsWith("/vendas") || pathname.startsWith("/pedidos")) {
      setOpenMenu("vendas");
    } else if (pathname.startsWith("/contas")) {
      setOpenMenu("financeiro");
    } else if (pathname.startsWith("/estoque")) {
      setOpenMenu("estoque");
    } else if (pathname.startsWith("/relatorios")) {
      setOpenMenu("sistema");
    }
  }, [pathname]);

  return (
    <>
      {/* BOTÃO MOBILE */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm shadow"
      >
        Menu
      </button>

      {/* OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static z-50
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          ${collapsed ? "w-20" : "w-72"}
          min-h-screen
          bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950
          border-r border-slate-800
          flex flex-col
          transition-all duration-300
        `}
      >
        {/* LOGO */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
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

        {/* MENU */}
        <nav className="flex-1 px-3 py-6 text-sm space-y-4 overflow-y-auto">
          <MenuItem
            href="/dashboard"
            label="Dashboard"
            pathname={pathname}
            collapsed={collapsed}
          />

          <MenuGroup
            title="Cadastros"
            open={openMenu === "cadastros"}
            onClick={() => setOpenMenu(openMenu === "cadastros" ? null : "cadastros")}
            collapsed={collapsed}
          >
            <SubItem href="/clientes" label="Clientes" pathname={pathname} />
            <SubItem href="/produtos" label="Produtos" pathname={pathname} />
            <SubItem href="/usuarios" label="Usuários" pathname={pathname} />
          </MenuGroup>

          <MenuGroup
            title="Vendas"
            open={openMenu === "vendas"}
            onClick={() => setOpenMenu(openMenu === "vendas" ? null : "vendas")}
            collapsed={collapsed}
          >
            <SubItem href="/pedidos" label="Pedidos" pathname={pathname} />
            <SubItem href="/vendas" label="Vendas" pathname={pathname} />
          </MenuGroup>

          <MenuGroup
            title="Financeiro"
            open={openMenu === "financeiro"}
            onClick={() => setOpenMenu(openMenu === "financeiro" ? null : "financeiro")}
            collapsed={collapsed}
          >
            <SubItem href="/contas-receber" label="Contas a Receber" pathname={pathname} />
            <SubItem href="/contas-pagar" label="Contas a Pagar" pathname={pathname} />
            <SubItem href="/fluxo-caixa" label="Fluxo de Caixa" pathname={pathname} />
          </MenuGroup>

          <MenuGroup
            title="Estoque"
            open={openMenu === "estoque"}
            onClick={() => setOpenMenu(openMenu === "estoque" ? null : "estoque")}
            collapsed={collapsed}
          >
            <SubItem href="/estoque" label="Controle de Estoque" pathname={pathname} />
            <SubItem href="/movimentacoes" label="Movimentações" pathname={pathname} />
          </MenuGroup>
        </nav>

        {/* USUÁRIO */}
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
    </>
  );
}

/* ================= COMPONENTES ================= */

function MenuItem({
  href,
  label,
  pathname,
  collapsed,
}: {
  href: string;
  label: string;
  pathname: string | null;
  collapsed: boolean;
}) {
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3 px-4 py-2.5 rounded-lg transition
        ${active ? "bg-blue-600 text-white shadow" : "text-slate-300 hover:bg-slate-800"}
      `}
    >
      <span className="w-2 h-2 rounded-full bg-blue-500" />
      {!collapsed && label}
    </Link>
  );
}

function MenuGroup({
  title,
  open,
  onClick,
  collapsed,
  children,
}: {
  title: string;
  open: boolean;
  onClick: () => void;
  collapsed: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      {!collapsed && (
        <button
          onClick={onClick}
          className="w-full flex justify-between items-center px-4 py-2 text-xs uppercase tracking-widest text-slate-400 hover:text-white"
        >
          {title}
          <span className={`transition ${open ? "rotate-90" : ""}`}>▶</span>
        </button>
      )}

      {open && !collapsed && (
        <div className="ml-4 mt-2 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

function SubItem({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string | null;
}) {
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={`
        block px-4 py-2 rounded-md text-sm transition
        ${
          active
            ? "bg-blue-600/80 text-white"
            : "text-slate-400 hover:bg-slate-800 hover:text-white"
        }
      `}
    >
      {label}
    </Link>
  );
}


