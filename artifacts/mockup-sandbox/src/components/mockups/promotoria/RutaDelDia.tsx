import { MapPin, CheckCircle2, Clock, ChevronRight, Bell, User, Navigation, AlertCircle, Circle } from "lucide-react";

const stores = [
  { id: 1, name: "Walmart Insurgentes", chain: "Walmart", address: "Av. Insurgentes Sur 1234", status: "done", time: "08:45", duration: "45 min", distance: "✓ Visitada", priority: "normal" },
  { id: 2, name: "Chedraui Pedregal", chain: "Chedraui", address: "Periférico Sur 4200", status: "active", time: "10:30", duration: "--", distance: "0.4 km", priority: "alta" },
  { id: 3, name: "Soriana Tlalpan", chain: "Soriana", address: "Calzada de Tlalpan 2909", status: "pending", time: "12:00", duration: "--", distance: "3.2 km", priority: "normal" },
  { id: 4, name: "HEB Perisur", chain: "HEB", address: "Periférico Sur 4690", status: "pending", time: "14:30", duration: "--", distance: "5.1 km", priority: "normal" },
  { id: 5, name: "La Comer Copilco", chain: "La Comer", address: "Copilco 320", status: "pending", time: "16:00", duration: "--", distance: "6.8 km", priority: "normal" },
];

const chainColors: Record<string, string> = {
  Walmart: "bg-blue-100 text-blue-700",
  Chedraui: "bg-red-100 text-red-700",
  Soriana: "bg-orange-100 text-orange-700",
  HEB: "bg-green-100 text-green-700",
  "La Comer": "bg-purple-100 text-purple-700",
};

export function RutaDelDia() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-[#1e40af] px-4 pt-10 pb-14 relative overflow-hidden">
        <div className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute -top-4 -left-4 w-32 h-32 rounded-full bg-white/5" />
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div>
            <p className="text-blue-200 text-xs">Miércoles, 2 abr 2026</p>
            <h1 className="text-white text-lg font-bold">Ruta del Día</h1>
          </div>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </button>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 relative z-10">
          {[{label: "Total", value: "5", sub: "tiendas"}, {label: "Visitadas", value: "1", sub: "de 5"}, {label: "Pendientes", value: "4", sub: "hoy"}].map(s => (
            <div key={s.label} className="flex-1 bg-white/10 backdrop-blur rounded-xl p-2.5 text-center">
              <p className="text-white font-bold text-lg leading-none">{s.value}</p>
              <p className="text-blue-200 text-xs mt-0.5">{s.sub}</p>
              <p className="text-blue-300 text-[10px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 -mt-6 rounded-t-3xl bg-slate-50 pt-4 px-4 overflow-auto">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-slate-800 text-sm">Tiendas asignadas</h2>
          <button className="flex items-center gap-1 text-blue-600 text-xs font-medium">
            <Navigation className="w-3 h-3" /> Ver mapa
          </button>
        </div>

        <div className="space-y-2.5 pb-24">
          {stores.map(store => (
            <div key={store.id} className={`bg-white rounded-2xl p-3.5 shadow-sm border ${store.status === "active" ? "border-blue-200 ring-1 ring-blue-400" : "border-transparent"}`}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  {store.status === "done" ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> :
                   store.status === "active" ? <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full animate-pulse" /></div> :
                   <Circle className="w-5 h-5 text-slate-300" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-slate-800 text-sm truncate">{store.name}</p>
                    {store.priority === "alta" && <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">ALTA</span>}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${chainColors[store.chain]}`}>{store.chain}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                    <p className="text-slate-400 text-xs truncate">{store.address}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{store.time}</span>
                    </div>
                    <span className="text-xs text-slate-400">{store.distance}</span>
                    {store.status === "done" && <span className="text-xs text-emerald-600">· {store.duration}</span>}
                  </div>
                </div>
                <button className="flex-shrink-0 self-center">
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              {store.status === "active" && (
                <button className="mt-3 w-full py-2.5 bg-[#1e40af] rounded-xl text-white text-xs font-semibold">
                  Iniciar visita →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex px-2 py-2 safe-area-pb shadow-xl">
        {[{icon: "🗺️", label: "Ruta"}, {icon: "📋", label: "Actividades"}, {icon: "⚠️", label: "Incidencias"}, {icon: "📊", label: "Reportes"}].map((item, i) => (
          <button key={item.label} className={`flex-1 flex flex-col items-center gap-0.5 py-1 rounded-xl ${i === 0 ? "text-blue-600" : "text-slate-400"}`}>
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
