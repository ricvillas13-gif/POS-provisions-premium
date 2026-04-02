import { Wine, Users, Clock, Plus, ChevronRight, Utensils, CreditCard, ArrowRightLeft, Bell, User, LogOut } from "lucide-react";

const mesas = [
  { id: 1, num: "01", status: "ocupada", personas: 2, tiempo: "45 min", total: 890, items: 3, server: "María" },
  { id: 2, num: "02", status: "libre", personas: 0, tiempo: null, total: 0, items: 0, server: null },
  { id: 3, num: "03", status: "ocupada", personas: 4, tiempo: "1h 20m", total: 2340, items: 8, server: "Carlos" },
  { id: 4, num: "04", status: "cuenta", personas: 2, tiempo: "2h 05m", total: 1650, items: 5, server: "María" },
  { id: 5, num: "05", status: "libre", personas: 0, tiempo: null, total: 0, items: 0, server: null },
  { id: 6, num: "06", status: "libre", personas: 0, tiempo: null, total: 0, items: 0, server: null },
  { id: 7, num: "07", status: "reservada", personas: 6, tiempo: "19:30", total: 0, items: 0, server: null },
  { id: 8, num: "08", status: "ocupada", personas: 3, tiempo: "30 min", total: 560, items: 4, server: "Carlos" },
  { id: 9, num: "B1", status: "ocupada", personas: 2, tiempo: "15 min", total: 240, items: 2, server: "María", barra: true },
  { id: 10, num: "B2", status: "libre", personas: 0, tiempo: null, total: 0, items: 0, server: null, barra: true },
  { id: 11, num: "B3", status: "libre", personas: 0, tiempo: null, total: 0, items: 0, server: null, barra: true },
  { id: 12, num: "B4", status: "cuenta", personas: 1, tiempo: "50 min", total: 485, items: 2, server: "Carlos", barra: true },
];

const statusConfig: Record<string, { bg: string; border: string; label: string; dot: string; text: string }> = {
  libre: { bg: "bg-[#1e293b]", border: "border-white/5 hover:border-emerald-500/40", label: "Libre", dot: "bg-emerald-400", text: "text-emerald-400" },
  ocupada: { bg: "bg-[#1e293b]", border: "border-[#7c3aed]/30", label: "Ocupada", dot: "bg-[#a78bfa]", text: "text-[#a78bfa]" },
  cuenta: { bg: "bg-[#1e293b]", border: "border-amber-500/40", label: "Pide cuenta", dot: "bg-amber-400", text: "text-amber-400" },
  reservada: { bg: "bg-[#1e293b]", border: "border-blue-500/30", label: "Reservada", dot: "bg-blue-400", text: "text-blue-400" },
};

const mesas_sala = mesas.filter(m => !m.barra);
const mesas_barra = mesas.filter(m => m.barra);

export function GestionMesas() {
  const ocupadas = mesas.filter(m => m.status === "ocupada" || m.status === "cuenta").length;
  const totalVentas = mesas.reduce((s, m) => s + m.total, 0);
  const cuentasPendientes = mesas.filter(m => m.status === "cuenta").length;

  return (
    <div className="w-full h-screen bg-[#0f172a] flex flex-col overflow-hidden" style={{fontFamily:"'Inter', sans-serif"}}>
      {/* Header */}
      <div className="bg-[#1e293b] border-b border-white/5 px-5 py-2.5 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#7c3aed] flex items-center justify-center">
            <Wine className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">Vino & Co.</span>
          <span className="text-slate-500 text-xs">· Mesas</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-4 text-xs">
          <div className="text-center">
            <p className="text-slate-500">Mesas activas</p>
            <p className="text-white font-bold">{ocupadas}/{mesas.length}</p>
          </div>
          <div className="text-center">
            <p className="text-slate-500">Total abierto</p>
            <p className="text-[#a78bfa] font-bold">${totalVentas.toLocaleString()}</p>
          </div>
          <div className="text-center">
            <p className="text-slate-500">Cuentas</p>
            <p className={`font-bold ${cuentasPendientes > 0 ? "text-amber-400" : "text-slate-400"}`}>{cuentasPendientes}</p>
          </div>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1.5">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-300 text-xs">María G.</span>
        </div>
        <button className="relative">
          <Bell className="w-4 h-4 text-slate-400" />
          {cuentasPendientes > 0 && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-400 rounded-full" />}
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5">
        {/* Legend */}
        <div className="flex items-center gap-4 mb-5">
          {Object.entries(statusConfig).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${val.dot}`} />
              <span className="text-slate-400 text-xs">{val.label}</span>
            </div>
          ))}
          <div className="flex-1" />
          <button className="flex items-center gap-1.5 bg-[#7c3aed] text-white text-xs font-medium px-3 py-1.5 rounded-lg">
            <Plus className="w-3 h-3" /> Nueva cuenta rápida
          </button>
        </div>

        {/* Sala */}
        <div className="mb-6">
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Sala — Mesas</p>
          <div className="grid grid-cols-4 gap-3">
            {mesas_sala.map(mesa => {
              const cfg = statusConfig[mesa.status];
              return (
                <button key={mesa.id} className={`${cfg.bg} border ${cfg.border} rounded-2xl p-4 text-left transition-all hover:scale-[1.02] relative`}>
                  {mesa.status === "cuenta" && (
                    <div className="absolute -top-1.5 -right-1.5 bg-amber-400 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      CUENTA
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-white font-bold text-xl leading-none">{mesa.num}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        <span className={`text-[10px] font-medium ${cfg.text}`}>{cfg.label}</span>
                      </div>
                    </div>
                    <Utensils className="w-4 h-4 text-slate-600" />
                  </div>

                  {mesa.status !== "libre" && mesa.status !== "reservada" && (
                    <>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                          <Users className="w-3 h-3" />{mesa.personas} personas
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                          <Clock className="w-3 h-3" />{mesa.tiempo}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 text-xs">{mesa.items} items</span>
                          <span className="text-white font-bold text-sm">${mesa.total.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-1.5">
                        {mesa.status === "cuenta" ? (
                          <div className="flex-1 flex items-center justify-center gap-1 bg-amber-500/20 text-amber-400 text-[10px] font-semibold py-1.5 rounded-lg">
                            <CreditCard className="w-3 h-3" /> Cobrar
                          </div>
                        ) : (
                          <div className="flex-1 flex items-center justify-center gap-1 bg-[#7c3aed]/20 text-[#a78bfa] text-[10px] font-semibold py-1.5 rounded-lg">
                            <ChevronRight className="w-3 h-3" /> Ver cuenta
                          </div>
                        )}
                        <div className="flex items-center justify-center w-7 bg-white/5 rounded-lg">
                          <ArrowRightLeft className="w-3 h-3 text-slate-500" />
                        </div>
                      </div>
                    </>
                  )}

                  {mesa.status === "reservada" && (
                    <div className="mt-2">
                      <p className="text-slate-400 text-xs flex items-center gap-1"><Users className="w-3 h-3" /> {mesa.personas} personas</p>
                      <p className="text-blue-400 text-xs font-semibold mt-1">Reserva {mesa.tiempo}</p>
                    </div>
                  )}

                  {mesa.status === "libre" && (
                    <div className="mt-3 flex items-center justify-center bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold py-1.5 rounded-lg">
                      <Plus className="w-3 h-3 mr-1" /> Abrir mesa
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Barra */}
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Barra</p>
          <div className="grid grid-cols-4 gap-3">
            {mesas_barra.map(mesa => {
              const cfg = statusConfig[mesa.status];
              return (
                <button key={mesa.id} className={`${cfg.bg} border ${cfg.border} rounded-2xl p-4 text-left transition-all hover:scale-[1.02]`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-white font-bold text-lg leading-none">Barra {mesa.num.replace("B","")}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        <span className={`text-[10px] ${cfg.text}`}>{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                  {mesa.total > 0 && (
                    <p className="text-white font-bold text-sm">${mesa.total.toLocaleString()}</p>
                  )}
                  {mesa.status === "libre" && (
                    <p className="text-emerald-500/70 text-xs mt-1">+ Abrir</p>
                  )}
                  {mesa.status === "cuenta" && (
                    <p className="text-amber-400 text-xs font-semibold mt-1">Cobrar →</p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
