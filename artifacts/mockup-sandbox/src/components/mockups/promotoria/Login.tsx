import { useState } from "react";
import { Eye, EyeOff, ShoppingCart, Lock, User } from "lucide-react";

export function Login() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0f172a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-72 bg-gradient-to-br from-[#1e40af] to-[#0f172a] rounded-b-[60px]" />
      <div className="absolute top-8 right-8 w-40 h-40 rounded-full bg-[#1e40af]/20 blur-2xl" />
      <div className="absolute top-24 left-4 w-24 h-24 rounded-full bg-[#3b82f6]/10 blur-xl" />

      <div className="relative z-10 flex flex-col items-center pt-14 pb-6 px-6">
        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-4 shadow-lg shadow-blue-900/40">
          <ShoppingCart className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-white text-2xl font-bold tracking-tight">PromoTrack</h1>
        <p className="text-blue-300 text-sm mt-1">Gestión de promotores de campo</p>
      </div>

      <div className="relative z-10 flex-1 mx-4 mt-2 bg-white rounded-3xl shadow-2xl p-6 flex flex-col">
        <h2 className="text-[#0f172a] text-xl font-bold mb-1">Bienvenido</h2>
        <p className="text-slate-500 text-sm mb-6">Inicia sesión para continuar</p>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Usuario</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                defaultValue="jgarcia"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 block">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPass ? "text" : "password"}
                defaultValue="••••••••"
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <button className="mt-6 w-full py-3.5 bg-[#1e40af] rounded-xl text-white font-semibold text-sm shadow-lg shadow-blue-900/30 active:scale-95 transition-transform">
          Iniciar sesión
        </button>

        <p className="text-center text-xs text-slate-400 mt-4">
          ¿Olvidaste tu contraseña? <span className="text-blue-600 font-medium">Recuperar</span>
        </p>

        <div className="mt-auto pt-6">
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
              <ShoppingCart className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700">Zona asignada</p>
              <p className="text-xs text-slate-500">CDMX Norte • 12 tiendas</p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-300 mt-4">v2.1.0 · © 2026 PromoTrack</p>
      </div>
    </div>
  );
}
