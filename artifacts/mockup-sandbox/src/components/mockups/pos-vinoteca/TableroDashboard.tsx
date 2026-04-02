import { TrendingUp, TrendingDown, AlertTriangle, Wine, Package, BarChart3, ArrowUpRight, ArrowDownRight, ShoppingBag, Users, Clock, Bell, User, RefreshCw } from "lucide-react";

const ventasPorCategoria = [
  { cat: "Vinos", venta: 18400, pct: 52, color: "#7c3aed", barW: "52%" },
  { cat: "Quesos", venta: 7200, pct: 20, color: "#f59e0b", barW: "20%" },
  { cat: "Charcutería", venta: 5600, pct: 16, color: "#f43f5e", barW: "16%" },
  { cat: "Menú en sitio", venta: 4200, pct: 12, color: "#10b981", barW: "12%" },
];

const fefoAlertas = [
  { prod: "Brie de Meaux AOP", dias: 3, lote: "L2024-08", stock: "850g", severity: "alta" },
  { prod: "Jamón Serrano Gran Reserva", dias: 6, lote: "L2024-07", stock: "1.2kg", severity: "media" },
  { prod: "Manchego Semicurado", dias: 11, lote: "L2024-09", stock: "400g", severity: "baja" },
];

const horario = [
  { hora: "10", venta: 1200 },
  { hora: "11", venta: 2800 },
  { hora: "12", venta: 4100 },
  { hora: "13", venta: 5600 },
  { hora: "14", venta: 3900 },
  { hora: "15", venta: 2200 },
  { hora: "16", venta: 3400 },
  { hora: "17", venta: 5100 },
  { hora: "18", venta: 6800 },
  { hora: "19", venta: 4100 },
];

const maxVenta = Math.max(...horario.map(h => h.venta));

export function TableroDashboard() {
  return (
    <div className="w-full h-screen bg-[#0f172a] flex flex-col overflow-hidden" style={{fontFamily:"'Inter', sans-serif"}}>
      {/* Header */}
      <div className="bg-[#1e293b] border-b border-white/5 px-5 py-2.5 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#7c3aed] flex items-center justify-center">
            <Wine className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">Vino & Co.</span>
          <span className="text-slate-500 text-xs">· Tablero Gerencial</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
          <RefreshCw className="w-3 h-3" /> Actualizado hace 2 min
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1.5">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-300 text-xs">Admin</span>
        </div>
        <button className="relative">
          <Bell className="w-4 h-4 text-slate-400" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5 space-y-4">
        {/* KPI cards */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "Ventas del día", value: "$35,400", sub: "+12% vs ayer", up: true, icon: <ShoppingBag className="w-4 h-4" />, color: "text-[#a78bfa]" },
            { label: "Margen bruto", value: "61.4%", sub: "+2.1pp vs semana", up: true, icon: <TrendingUp className="w-4 h-4" />, color: "text-emerald-400" },
            { label: "Merma del día", value: "$840", sub: "+$120 vs ayer", up: false, icon: <TrendingDown className="w-4 h-4" />, color: "text-amber-400" },
            { label: "Clientes atendidos", value: "47", sub: "12 en sitio · 35 mostrador", up: true, icon: <Users className="w-4 h-4" />, color: "text-blue-400" },
          ].map(kpi => (
            <div key={kpi.label} className="bg-[#1e293b] border border-white/5 rounded-2xl p-4">
              <div className="flex items-start justify-between mb-3">
                <p className="text-slate-400 text-xs">{kpi.label}</p>
                <div className={`${kpi.color} opacity-70`}>{kpi.icon}</div>
              </div>
              <p className={`${kpi.color} text-2xl font-bold leading-none`}>{kpi.value}</p>
              <div className={`flex items-center gap-1 mt-2 text-xs ${kpi.up ? "text-emerald-400" : "text-red-400"}`}>
                {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.sub}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Ventas por hora */}
          <div className="col-span-2 bg-[#1e293b] border border-white/5 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white font-semibold text-sm">Ventas por hora</p>
                <p className="text-slate-500 text-xs">Hoy · Total $35,400</p>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                <Clock className="w-3.5 h-3.5" /> Tiempo real
              </div>
            </div>
            <div className="flex items-end gap-2 h-32">
              {horario.map((h, i) => (
                <div key={h.hora} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md transition-all"
                    style={{
                      height: `${(h.venta / maxVenta) * 100}%`,
                      background: i === horario.length - 1
                        ? "linear-gradient(to top, #7c3aed, #a78bfa)"
                        : "rgba(124,58,237,0.3)"
                    }}
                  />
                  <span className="text-slate-600 text-[9px]">{h.hora}h</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ventas por categoría */}
          <div className="bg-[#1e293b] border border-white/5 rounded-2xl p-4">
            <p className="text-white font-semibold text-sm mb-1">Por categoría</p>
            <p className="text-slate-500 text-xs mb-4">Hoy</p>
            <div className="space-y-3">
              {ventasPorCategoria.map(v => (
                <div key={v.cat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{v.cat}</span>
                    <span className="text-slate-400">{v.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: v.barW, backgroundColor: v.color }} />
                  </div>
                  <p className="text-right text-[10px] text-slate-500 mt-0.5">${v.venta.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* FEFO Alertas */}
          <div className="bg-[#1e293b] border border-amber-500/20 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <p className="text-white font-semibold text-sm">Alertas FEFO — Próximos a caducar</p>
              <span className="ml-auto bg-amber-500/20 text-amber-400 text-[10px] px-2 py-0.5 rounded-full font-bold">{fefoAlertas.length}</span>
            </div>
            <div className="space-y-2.5">
              {fefoAlertas.map(a => (
                <div key={a.prod} className="flex items-center gap-3 bg-white/3 rounded-xl p-3 border border-white/5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    a.severity === "alta" ? "bg-red-500/20" : a.severity === "media" ? "bg-amber-500/20" : "bg-blue-500/20"
                  }`}>
                    <Package className={`w-4 h-4 ${
                      a.severity === "alta" ? "text-red-400" : a.severity === "media" ? "text-amber-400" : "text-blue-400"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-200 text-xs font-medium truncate">{a.prod}</p>
                    <p className="text-slate-500 text-[10px]">Lote {a.lote} · {a.stock}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-sm font-bold ${a.severity === "alta" ? "text-red-400" : a.severity === "media" ? "text-amber-400" : "text-blue-400"}`}>{a.dias}d</p>
                    <p className="text-slate-600 text-[10px]">restantes</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top productos */}
          <div className="bg-[#1e293b] border border-white/5 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white font-semibold text-sm">Productos más vendidos</p>
              <p className="text-slate-500 text-xs">Hoy</p>
            </div>
            <div className="space-y-2.5">
              {[
                { rank: 1, name: "Malbec Achaval Ferrer", cat: "Vino", units: 8, revenue: 3880, color: "#7c3aed" },
                { rank: 2, name: "Tabla Mixta Grande", cat: "Menú", units: 6, revenue: 2520, color: "#10b981" },
                { rank: 3, name: "Manchego Curado D.O.", cat: "Queso", units: 5, revenue: 1112, color: "#f59e0b" },
                { rank: 4, name: "Jamón Ibérico Pata Negra", cat: "Charcut.", units: 4, revenue: 2200, color: "#f43f5e" },
                { rank: 5, name: "Rioja Gran Reserva", cat: "Vino", units: 3, revenue: 2670, color: "#7c3aed" },
              ].map(p => (
                <div key={p.rank} className="flex items-center gap-3">
                  <span className="text-slate-600 text-xs w-4 text-right">{p.rank}</span>
                  <div className="w-1 h-6 rounded-full" style={{ backgroundColor: p.color + "60" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-200 text-xs font-medium truncate">{p.name}</p>
                    <p className="text-slate-500 text-[10px]">{p.cat} · {p.units} uds</p>
                  </div>
                  <p className="text-slate-300 text-xs font-semibold flex-shrink-0">${p.revenue.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
