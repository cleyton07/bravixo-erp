// export default function DashboardPage() {
//   return (
//     <div className="space-y-8">
//       {/* HEADER */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold">Dashboard</h1>
//           <p className="text-slate-400">
//             Visão geral do sistema
//           </p>
//         </div>

//         <select className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2">
//           <option>Últimos 30 dias</option>
//           <option>Este mês</option>
//           <option>Este ano</option>
//         </select>
//       </div>

//       {/* KPIs */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <Kpi
//           title="Receita"
//           value="R$ 32.450"
//           info="+12% este mês"
//           highlight
//         />
//         <Kpi title="Vendas" value="248" info="+8%" />
//         <Kpi title="Clientes" value="128" info="+5%" />
//         <Kpi title="Ticket Médio" value="R$ 131" info="-2%" />
//       </div>

//       {/* BLOCO CENTRAL */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* GRÁFICO */}
//         <div className="lg:col-span-2 bg-slate-800 rounded-xl p-6">
//           <h2 className="font-semibold mb-4">
//             Vendas por período
//           </h2>

//           <div className="h-64 flex items-center justify-center text-slate-500">
//             📈 Gráfico entra aqui
//           </div>
//         </div>

//         {/* STATUS */}
//         <div className="bg-slate-800 rounded-xl p-6">
//           <h2 className="font-semibold mb-4">
//             Status do Sistema
//           </h2>

//           <ul className="space-y-4">
//             <Status label="Pedidos pendentes" value="12" />
//             <Status label="Estoque crítico" value="3" danger />
//             <Status label="Boletos vencendo hoje" value="5" />
//           </ul>
//         </div>
//       </div>

//       {/* TABELA */}
//       <div className="bg-slate-800 rounded-xl p-6">
//         <h2 className="font-semibold mb-4">
//           Últimas Vendas
//         </h2>

//         <table className="w-full text-sm">
//           <thead className="text-slate-400">
//             <tr>
//               <th className="text-left py-2">Cliente</th>
//               <th>Valor</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr className="border-t border-slate-700">
//               <td className="py-3">Empresa Alpha</td>
//               <td className="text-center">R$ 1.250</td>
//               <td className="text-center text-green-400">
//                 Pago
//               </td>
//             </tr>
//             <tr className="border-t border-slate-700">
//               <td className="py-3">Cliente Beta</td>
//               <td className="text-center">R$ 780</td>
//               <td className="text-center text-yellow-400">
//                 Pendente
//               </td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// /* COMPONENTES AUXILIARES */

// function Kpi({
//   title,
//   value,
//   info,
//   highlight,
// }: any) {
//   return (
//     <div
//       className={`rounded-xl p-6 ${
//         highlight
//           ? "bg-blue-600 text-white"
//           : "bg-slate-800"
//       }`}
//     >
//       <p className="text-sm opacity-80">{title}</p>
//       <h2 className="text-3xl font-bold mt-2">{value}</h2>
//       <p className="text-sm mt-2 opacity-70">{info}</p>
//     </div>
//   );
// }

// function Status({
//   label,
//   value,
//   danger,
// }: any) {
//   return (
//     <li className="flex justify-between">
//       <span className="text-slate-400">{label}</span>
//       <span
//         className={
//           danger ? "text-red-400" : "text-slate-200"
//         }
//       >
//         {value}
//       </span>
//     </li>
//   );
// }


export default function DashboardPage() {
  return (
    <div className="space-y-12">
      {/* HEADER */}
      <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Painel Geral
          </h1>
          <p className="text-slate-400 mt-2">
            Controle total da operação em tempo real
          </p>
        </div>

        <div className="flex items-center gap-4">
          <select className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-200 focus:ring-2 focus:ring-blue-600 outline-none">
            <option>Últimos 7 dias</option>
            <option>Últimos 30 dias</option>
            <option>Este ano</option>
          </select>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl text-sm font-semibold text-white shadow">
            Exportar dados
          </button>
        </div>
      </header>

      {/* KPIs PREMIUM */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <Kpi
          title="Receita Total"
          value="R$ 324.500"
          trend="+18.4%"
          subtitle="comparado ao período anterior"
          highlight
        />
        <Kpi
          title="Pedidos"
          value="1.248"
          trend="+9.1%"
          subtitle="pedidos processados"
        />
        <Kpi
          title="Clientes Ativos"
          value="892"
          trend="+6.7%"
          subtitle="base ativa"
        />
        <Kpi
          title="Ticket Médio"
          value="R$ 260"
          trend="-2.3%"
          subtitle="leve retração"
          danger
        />
      </section>

      {/* BLOCO PRINCIPAL */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* PERFORMANCE */}
        <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">
                Performance de Vendas
              </h2>
              <p className="text-sm text-slate-400">
                Evolução diária do faturamento
              </p>
            </div>
            <span className="text-xs text-slate-500">
              Atualizado há 5 min
            </span>
          </div>

          <div className="h-72 rounded-2xl border border-dashed border-slate-700 flex items-center justify-center text-slate-500">
            📊 Gráfico avançado (Recharts / API)
          </div>
        </div>

        {/* ALERTAS */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">
            Alertas Inteligentes
          </h2>

          <div className="space-y-5">
            <Alert
              title="Estoque crítico"
              description="3 produtos abaixo do mínimo"
              type="danger"
            />
            <Alert
              title="Boletos a vencer"
              description="5 cobranças hoje"
              type="warning"
            />
            <Alert
              title="Meta atingida"
              description="Meta mensal alcançada"
              type="success"
            />
          </div>
        </div>
      </section>

      {/* TABELA PREMIUM */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">
              Últimas Transações
            </h2>
            <p className="text-sm text-slate-400">
              Movimentações recentes
            </p>
          </div>
          <button className="text-sm text-blue-500 hover:text-blue-400">
            Ver relatório completo
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr>
                <th className="text-left py-4">Cliente</th>
                <th className="text-center">Valor</th>
                <th className="text-center">Status</th>
                <th className="text-right">Data</th>
              </tr>
            </thead>
            <tbody>
              <Row cliente="Empresa Alpha" valor="R$ 4.250" status="Pago" date="Hoje" success />
              <Row cliente="Cliente Beta" valor="R$ 1.780" status="Pendente" date="Ontem" />
              <Row cliente="Startup Zeta" valor="R$ 9.300" status="Pago" date="Ontem" success />
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTES PREMIUM ================= */

function Kpi({ title, value, trend, subtitle, highlight, danger }: any) {
  return (
    <div
      className={`rounded-3xl p-7 border transition hover:scale-[1.01]
        ${
          highlight
            ? "bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500 text-white shadow-xl"
            : "bg-slate-900 border-slate-800"
        }`}
    >
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-4xl font-extrabold mt-3">{value}</h2>
      <p className={`text-sm mt-3 ${danger ? "text-red-400" : "text-green-400"}`}>
        {trend}
      </p>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  );
}

function Alert({ title, description, type }: any) {
  const colors = {
    danger: "bg-red-500/10 text-red-400",
    warning: "bg-yellow-500/10 text-yellow-400",
    success: "bg-green-500/10 text-green-400",
  };

  return (
    <div className={`rounded-xl p-4 ${colors[type]}`}>
      <p className="font-semibold">{title}</p>
      <p className="text-sm opacity-80 mt-1">{description}</p>
    </div>
  );
}

function Row({ cliente, valor, status, date, success }: any) {
  return (
    <tr className="border-b border-slate-800 last:border-none">
      <td className="py-4 text-white">{cliente}</td>
      <td className="text-center">{valor}</td>
      <td className="text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            success
              ? "bg-green-500/10 text-green-400"
              : "bg-yellow-500/10 text-yellow-400"
          }`}
        >
          {status}
        </span>
      </td>
      <td className="text-right text-slate-400">{date}</td>
    </tr>
  );
}




