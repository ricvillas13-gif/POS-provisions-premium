import { MapPin, Camera, Clock, CheckCircle2, ChevronLeft, ShieldCheck, Wifi, WifiOff, Store } from "lucide-react";

export function CheckinTienda() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-[#1e40af] px-4 pt-10 pb-5 relative">
        <div className="flex items-center gap-3 mb-1">
          <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <div>
            <p className="text-blue-200 text-xs">Visita #2 de 5</p>
            <h1 className="text-white text-base font-bold">Check-in Tienda</h1>
          </div>
          <div className="ml-auto flex items-center gap-1.5 bg-emerald-500/20 px-2 py-1 rounded-full">
            <Wifi className="w-3 h-3 text-emerald-300" />
            <span className="text-xs text-emerald-300 font-medium">En línea</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pt-4 pb-24 space-y-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
              <Store className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800">Chedraui Pedregal</h2>
              <span className="inline-block text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Chedraui</span>
              <div className="flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                <p className="text-xs text-slate-500">Periférico Sur 4200, Pedregal</p>
              </div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="flex-1 bg-slate-50 rounded-xl p-2.5 text-center">
              <p className="text-xs text-slate-500">Hora planeada</p>
              <p className="font-bold text-slate-800 text-sm">10:30</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded-xl p-2.5 text-center">
              <p className="text-xs text-blue-500">Hora actual</p>
              <p className="font-bold text-blue-700 text-sm">10:22</p>
            </div>
            <div className="flex-1 bg-emerald-50 rounded-xl p-2.5 text-center">
              <p className="text-xs text-emerald-600">Estado</p>
              <p className="font-bold text-emerald-700 text-xs">A tiempo</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-700 text-sm mb-3">Foto de fachada</h3>
          <div className="w-full h-40 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent" />
            <Camera className="w-8 h-8 text-slate-400 relative z-10" />
            <p className="text-sm font-medium text-slate-500 relative z-10">Tomar foto de fachada</p>
            <p className="text-xs text-slate-400 relative z-10">Requerida para el check-in</p>
          </div>
          <button className="mt-2.5 w-full py-2.5 border-2 border-[#1e40af] text-[#1e40af] rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
            <Camera className="w-4 h-4" /> Abrir cámara
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-700 text-sm mb-3">Geolocalización</h3>
          <div className="w-full h-28 rounded-xl overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 relative flex items-center justify-center">
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-20">
              {Array.from({length:24}).map((_,i) => <div key={i} className="border border-slate-400" />)}
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/50 z-10">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="absolute bottom-2 left-2 bg-white/90 rounded-lg px-2 py-1">
              <p className="text-[10px] font-medium text-slate-700">Precisión: 12m</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <p className="text-xs text-slate-600">Dentro del rango permitido (50m)</p>
          </div>
          <div className="mt-1 text-xs text-slate-400 font-mono">19.3438° N, 99.1773° W</div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-700 text-sm mb-2">Actividades de hoy</h3>
          <div className="space-y-2">
            {["Relevamiento de precios", "Verificación de stock", "Revisión de exhibidores", "Reporte de incidencias"].map((task, i) => (
              <div key={task} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${i === 0 ? "border-blue-500 bg-blue-500" : "border-slate-300"}`}>
                  {i === 0 && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </div>
                <span className={`text-xs ${i === 0 ? "text-slate-800 font-medium" : "text-slate-400"}`}>{task}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 shadow-xl">
        <button className="w-full py-4 bg-[#1e40af] rounded-2xl text-white font-bold text-base shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          Confirmar Check-in
        </button>
        <p className="text-center text-xs text-slate-400 mt-2">Se registrará tu ubicación y hora exacta</p>
      </div>
    </div>
  );
}
