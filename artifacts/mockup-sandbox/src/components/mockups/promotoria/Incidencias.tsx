import { ChevronLeft, Plus, AlertTriangle, Camera, X, CheckCircle2, Clock, Tag, ChevronDown, MessageSquare } from "lucide-react";

const incidencias = [
  { id: 1, tipo: "Faltante en anaquel", producto: "Cheetos Flamin Hot 55g", severity: "alta", status: "abierta", hora: "10:45", nota: "Anaquel completamente vacío, pedido pendiente según encargado." },
  { id: 2, tipo: "Precio incorrecto", producto: "Pepsi 600ml", severity: "media", status: "reportada", hora: "10:52", nota: "Precio en góndola $19.50, precio correcto $22.00." },
  { id: 3, tipo: "Producto caducado", producto: "Sabritas Original", severity: "alta", status: "abierta", hora: "11:05", nota: "5 piezas con fecha 28/03. Retiradas del anaquel." },
];

const severityStyle: Record<string, {bg: string, text: string, dot: string}> = {
  alta: { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500" },
  media: { bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-400" },
  baja: { bg: "bg-blue-50", text: "text-blue-600", dot: "bg-blue-400" },
};

const statusStyle: Record<string, {bg: string, text: string}> = {
  abierta: { bg: "bg-red-100", text: "text-red-700" },
  reportada: { bg: "bg-amber-100", text: "text-amber-700" },
  resuelta: { bg: "bg-emerald-100", text: "text-emerald-700" },
};

export function Incidencias() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-[#1e40af] px-4 pt-10 pb-5">
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-blue-200 text-xs">Chedraui Pedregal</p>
            <h1 className="text-white text-base font-bold">Incidencias</h1>
          </div>
          <button className="flex items-center gap-1.5 bg-white text-[#1e40af] px-3 py-1.5 rounded-full shadow">
            <Plus className="w-3 h-3" />
            <span className="text-xs font-bold">Nueva</span>
          </button>
        </div>

        <div className="flex gap-2 mt-3">
          {[{label: "Abiertas", val: "2", color: "bg-red-400"}, {label: "Reportadas", val: "1", color: "bg-amber-400"}, {label: "Resueltas", val: "0", color: "bg-emerald-400"}].map(s => (
            <div key={s.label} className="flex-1 bg-white/10 rounded-xl p-2 text-center">
              <div className={`w-2 h-2 rounded-full ${s.color} mx-auto mb-1`} />
              <p className="text-white font-bold text-sm">{s.val}</p>
              <p className="text-blue-200 text-[10px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pt-3 pb-28 space-y-3">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-800">Acción requerida</p>
            <p className="text-xs text-amber-600">2 incidencias sin resolver antes del check-out</p>
          </div>
        </div>

        {incidencias.map(inc => {
          const sev = severityStyle[inc.severity];
          const sta = statusStyle[inc.status];
          return (
            <div key={inc.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className={`h-1 ${inc.severity === "alta" ? "bg-red-400" : "bg-amber-400"}`} />
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-slate-800 text-sm">{inc.tipo}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${sta.bg} ${sta.text}`}>
                        {inc.status.charAt(0).toUpperCase() + inc.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Tag className="w-3 h-3 text-slate-400" />
                      <p className="text-xs text-slate-500">{inc.producto}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <div className={`w-2 h-2 rounded-full ${sev.dot}`} />
                    <span className={`text-xs font-semibold capitalize ${sev.text}`}>{inc.severity}</span>
                  </div>
                </div>

                <div className="mt-2.5 bg-slate-50 rounded-xl p-2.5">
                  <p className="text-xs text-slate-600 leading-relaxed">{inc.nota}</p>
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">{inc.hora}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-lg">
                      <Camera className="w-3 h-3 text-slate-500" />
                      <span className="text-xs text-slate-500">Foto</span>
                    </button>
                    {inc.status === "abierta" && (
                      <button className="flex items-center gap-1 px-2 py-1 bg-emerald-50 rounded-lg">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span className="text-xs text-emerald-600 font-medium">Resolver</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button className="w-full py-3 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-400">
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">Agregar incidencia</span>
        </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 shadow-xl">
        <div className="flex gap-2">
          <button className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 text-sm font-semibold">
            Guardar
          </button>
          <button className="flex-1 py-3 bg-[#1e40af] rounded-xl text-white text-sm font-bold shadow-lg shadow-blue-900/20">
            Check-out ✓
          </button>
        </div>
      </div>
    </div>
  );
}
