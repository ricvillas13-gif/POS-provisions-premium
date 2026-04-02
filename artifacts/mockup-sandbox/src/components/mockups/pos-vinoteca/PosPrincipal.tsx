import { useState } from "react";
import { Search, ShoppingCart, X, Plus, Minus, CreditCard, Banknote, Smartphone, ChevronDown, Tag, User, Scale, Wine, Package, Utensils, ReceiptText, LogOut, Bell, Percent } from "lucide-react";

const products = [
  { id: 1, name: "Malbec Achaval Ferrer", sub: "Mendoza 2021", price: 485, unit: "botella", cat: "vino", plu: "V001", stock: 12 },
  { id: 2, name: "Manchego Curado D.O.", sub: "España · 12 meses", price: 89, unit: "100g", cat: "queso", plu: "Q001", stock: 1 },
  { id: 3, name: "Jamón Ibérico Pata Negra", sub: "España · Bellota", price: 220, unit: "100g", cat: "charcut", plu: "C001", stock: 1 },
  { id: 4, name: "Tabla Mixta Grande", sub: "Quesos + Charcutería", price: 420, unit: "pieza", cat: "menu", plu: "M001", stock: 99 },
  { id: 5, name: "Chardonnay Chablis 1er Cru", sub: "Borgona 2022", price: 1240, unit: "botella", cat: "vino", plu: "V002", stock: 4 },
  { id: 6, name: "Brie de Meaux AOP", sub: "Francia · Suave", price: 74, unit: "100g", cat: "queso", plu: "Q002", stock: 1 },
  { id: 7, name: "Salami Milano", sub: "Italia · Artesanal", price: 65, unit: "100g", cat: "charcut", plu: "C002", stock: 1 },
  { id: 8, name: "Emparedado de Brie", sub: "Pan artesanal + mermelada", price: 135, unit: "pieza", cat: "menu", plu: "M002", stock: 99 },
  { id: 9, name: "Rioja Gran Reserva", sub: "España 2018 · Tempranillo", price: 890, unit: "botella", cat: "vino", plu: "V003", stock: 6 },
  { id: 10, name: "Gorgonzola DOP", sub: "Italia · Azul cremoso", price: 95, unit: "100g", cat: "queso", plu: "Q003", stock: 1 },
  { id: 11, name: "Prosciutto di Parma", sub: "DOP · 24 meses", price: 185, unit: "100g", cat: "charcut", plu: "C003", stock: 1 },
  { id: 12, name: "Copa Malbec", sub: "150ml · Achaval Ferrer", price: 120, unit: "copa", cat: "menu", plu: "M003", stock: 99 },
];

const catIcons: Record<string, React.ReactNode> = {
  vino: <Wine className="w-3.5 h-3.5" />,
  queso: <Package className="w-3.5 h-3.5" />,
  charcut: <Utensils className="w-3.5 h-3.5" />,
  menu: <ReceiptText className="w-3.5 h-3.5" />,
};

const catColors: Record<string, string> = {
  vino: "bg-purple-100 text-purple-700",
  queso: "bg-amber-100 text-amber-700",
  charcut: "bg-rose-100 text-rose-700",
  menu: "bg-emerald-100 text-emerald-700",
};

const cartItems = [
  { id: 1, name: "Malbec Achaval Ferrer", sub: "botella", price: 485, qty: 2, unit: "botella" },
  { id: 2, name: "Manchego Curado", sub: "Q001 · 250g", price: 222.5, qty: 1, unit: "250g" },
  { id: 4, name: "Tabla Mixta Grande", sub: "M001", price: 420, qty: 1, unit: "pieza" },
];

const cats = [
  { key: "todos", label: "Todos" },
  { key: "vino", label: "Vinos" },
  { key: "queso", label: "Quesos" },
  { key: "charcut", label: "Charcutería" },
  { key: "menu", label: "Menú" },
];

export function PosPrincipal() {
  const [activeCat, setActiveCat] = useState("todos");
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const descuento = 0;
  const iva = subtotal * 0.16;
  const total = subtotal + iva - descuento;

  const filtered = activeCat === "todos" ? products : products.filter(p => p.cat === activeCat);

  return (
    <div className="w-full h-screen bg-[#0f172a] flex flex-col overflow-hidden" style={{fontFamily:"'Inter', sans-serif"}}>
      {/* Header */}
      <div className="bg-[#1e293b] border-b border-white/5 px-4 py-2.5 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#7c3aed] flex items-center justify-center">
            <Wine className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">Vino & Co.</span>
          <span className="text-slate-500 text-xs">· POS</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Scale className="w-3.5 h-3.5" />
          <span className="text-emerald-400">Báscula OK</span>
        </div>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1.5">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-300 text-xs">María G.</span>
          <ChevronDown className="w-3 h-3 text-slate-500" />
        </div>
        <button className="relative">
          <Bell className="w-4 h-4 text-slate-400" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <button className="text-slate-500 hover:text-slate-300">
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Products */}
        <div className="flex-1 flex flex-col overflow-hidden border-r border-white/5">
          {/* Search + PLU */}
          <div className="px-4 py-3 bg-[#0f172a] border-b border-white/5">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  placeholder="Buscar producto, PLU o código de barras..."
                  className="w-full pl-9 pr-4 py-2 bg-[#1e293b] border border-white/10 rounded-xl text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-[#7c3aed]/50"
                />
              </div>
              <button className="flex items-center gap-1.5 bg-[#7c3aed]/20 border border-[#7c3aed]/30 rounded-xl px-3 py-2 text-[#a78bfa] text-xs font-medium">
                <Tag className="w-3.5 h-3.5" /> PLU
              </button>
            </div>
            {/* Category filters */}
            <div className="flex gap-1.5 mt-2.5 overflow-x-auto">
              {cats.map(c => (
                <button
                  key={c.key}
                  onClick={() => setActiveCat(c.key)}
                  className={`flex-shrink-0 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    activeCat === c.key
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#1e293b] text-slate-400 border border-white/10 hover:border-white/20"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div className="flex-1 overflow-auto p-4 grid grid-cols-4 gap-2.5 content-start">
            {filtered.map(p => (
              <button
                key={p.id}
                className="bg-[#1e293b] hover:bg-[#263548] border border-white/5 hover:border-[#7c3aed]/40 rounded-xl p-3 text-left transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium flex items-center gap-1 ${catColors[p.cat]}`}>
                    {catIcons[p.cat]} {p.plu}
                  </span>
                  {(p.cat === "queso" || p.cat === "charcut") && (
                    <Scale className="w-3 h-3 text-slate-600 group-hover:text-[#a78bfa]" />
                  )}
                </div>
                <p className="text-slate-200 text-xs font-semibold leading-snug line-clamp-2">{p.name}</p>
                <p className="text-slate-500 text-[10px] mt-0.5 truncate">{p.sub}</p>
                <div className="mt-2 flex items-end justify-between">
                  <div>
                    <p className="text-white font-bold text-sm">${p.price.toLocaleString()}</p>
                    <p className="text-slate-600 text-[10px]">/{p.unit}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full bg-[#7c3aed]/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity`}>
                    <Plus className="w-3 h-3 text-[#a78bfa]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Cart */}
        <div className="w-80 flex flex-col bg-[#0f172a]">
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-[#a78bfa]" />
              <span className="text-white font-semibold text-sm">Venta actual</span>
              <span className="bg-[#7c3aed] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">{cartItems.length}</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="flex items-center gap-1 text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded-lg text-slate-400">
                <User className="w-3 h-3" /> Cliente
              </button>
            </div>
          </div>

          {/* Cart items */}
          <div className="flex-1 overflow-auto px-3 py-2 space-y-1.5">
            {cartItems.map(item => (
              <div key={item.id} className="bg-[#1e293b] rounded-xl p-2.5 border border-white/5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-200 text-xs font-medium truncate">{item.name}</p>
                    <p className="text-slate-500 text-[10px]">{item.sub}</p>
                  </div>
                  <button className="text-slate-600 hover:text-red-400">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1.5">
                    <button className="w-5 h-5 rounded bg-white/5 flex items-center justify-center text-slate-400">
                      <Minus className="w-2.5 h-2.5" />
                    </button>
                    <span className="text-white text-xs font-bold w-4 text-center">{item.qty}</span>
                    <button className="w-5 h-5 rounded bg-white/5 flex items-center justify-center text-slate-400">
                      <Plus className="w-2.5 h-2.5" />
                    </button>
                  </div>
                  <p className="text-white text-sm font-bold">${(item.price * item.qty).toLocaleString()}</p>
                </div>
              </div>
            ))}

            <button className="w-full py-2 border border-dashed border-white/10 rounded-xl text-slate-600 text-xs hover:border-[#7c3aed]/30 hover:text-[#a78bfa] transition-colors flex items-center justify-center gap-1">
              <Plus className="w-3 h-3" /> Agregar producto
            </button>
          </div>

          {/* Totals */}
          <div className="border-t border-white/5 px-4 py-3 space-y-1.5">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Subtotal</span>
              <span className="text-slate-300">${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1"><Percent className="w-3 h-3" /> Descuento</span>
              <button className="text-[#a78bfa] font-medium">+ Aplicar</button>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>IVA (16%)</span>
              <span>${iva.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-white pt-1.5 border-t border-white/10">
              <span>Total</span>
              <span className="text-[#a78bfa]">${total.toLocaleString('es-MX', {minimumFractionDigits:2})}</span>
            </div>
          </div>

          {/* Payment buttons */}
          <div className="px-3 pb-3 space-y-2">
            <button className="w-full py-3 bg-[#7c3aed] hover:bg-[#6d28d9] rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40">
              <CreditCard className="w-4 h-4" /> Cobrar con tarjeta
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2.5 bg-[#1e293b] border border-white/10 hover:border-white/20 rounded-xl text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5">
                <Banknote className="w-3.5 h-3.5" /> Efectivo
              </button>
              <button className="py-2.5 bg-[#1e293b] border border-white/10 hover:border-white/20 rounded-xl text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" /> Transferencia
              </button>
            </div>
            <button className="w-full py-2 text-slate-600 text-xs hover:text-slate-400 transition-colors">
              Cancelar venta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
