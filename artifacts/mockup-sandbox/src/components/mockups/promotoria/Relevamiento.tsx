import { ChevronLeft, Search, Package, Plus, Minus, Camera, AlertTriangle, CheckCircle2, ChevronDown, ChevronRight, ScanLine } from "lucide-react";

const products = [
  { id: 1, sku: "SNK-001", name: "Sabritas Original 45g", category: "Botanas", stock: 24, min: 12, price: 18.50, priceOk: true, space: 2, img: "🟡" },
  { id: 2, sku: "SNK-002", name: "Cheetos Flamin Hot 55g", category: "Botanas", stock: 6, min: 12, price: 21.00, priceOk: false, space: 1, img: "🔴" },
  { id: 3, sku: "BEB-001", name: "Pepsi 600ml", category: "Bebidas", stock: 18, min: 24, price: 22.00, priceOk: true, space: 3, img: "🔵" },
  { id: 4, sku: "BEB-002", name: "Gatorade Limón 500ml", category: "Bebidas", stock: 30, min: 20, price: 28.50, priceOk: true, space: 2, img: "🟢" },
];

export function Relevamiento() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-[#1e40af] px-4 pt-10 pb-5">
        <div className="flex items-center gap-3 mb-3">
          <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-blue-200 text-xs">Chedraui Pedregal</p>
            <h1 className="text-white text-base font-bold">Relevamiento</h1>
          </div>
          <button className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full">
            <ScanLine className="w-3 h-3 text-white" />
            <span className="text-xs text-white">Escanear</span>
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            placeholder="Buscar producto o SKU..."
            className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl text-sm text-slate-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pt-3 pb-28">
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1 -mx-4 px-4">
          {["Todos", "Botanas", "Bebidas", "Lácteos", "Dulces"].map((cat, i) => (
            <button key={cat} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold ${i === 0 ? "bg-[#1e40af] text-white" : "bg-white text-slate-500 border border-slate-200"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{products.length} productos</p>
          <div className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
            <AlertTriangle className="w-3 h-3" />
            <span>2 alertas</span>
          </div>
        </div>

        <div className="space-y-2.5">
          {products.map(product => {
            const stockOk = product.stock >= product.min;
            return (
              <div key={product.id} className={`bg-white rounded-2xl p-3.5 shadow-sm border ${!stockOk || !product.priceOk ? "border-amber-200" : "border-transparent"}`}>
                <div className="flex items-start gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl flex-shrink-0">
                    {product.img}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-800 text-xs leading-tight">{product.name}</p>
                        <p className="text-slate-400 text-[10px]">{product.sku}</p>
                      </div>
                      <Camera className="w-4 h-4 text-slate-300 flex-shrink-0 mt-0.5" />
                    </div>

                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      <div className={`rounded-lg p-2 text-center ${!stockOk ? "bg-red-50" : "bg-emerald-50"}`}>
                        <p className="text-[10px] text-slate-500">Stock</p>
                        <p className={`font-bold text-sm ${!stockOk ? "text-red-600" : "text-emerald-600"}`}>{product.stock}</p>
                        <p className="text-[9px] text-slate-400">min {product.min}</p>
                      </div>
                      <div className={`rounded-lg p-2 text-center ${!product.priceOk ? "bg-amber-50" : "bg-slate-50"}`}>
                        <p className="text-[10px] text-slate-500">Precio</p>
                        <p className={`font-bold text-sm ${!product.priceOk ? "text-amber-600" : "text-slate-700"}`}>${product.price}</p>
                        {!product.priceOk && <p className="text-[9px] text-amber-500">Revisar</p>}
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2 text-center">
                        <p className="text-[10px] text-slate-500">Frentes</p>
                        <p className="font-bold text-sm text-slate-700">{product.space}</p>
                        <p className="text-[9px] text-slate-400">anaquel</p>
                      </div>
                    </div>

                    {(!stockOk || !product.priceOk) && (
                      <div className={`mt-2 flex items-center gap-1.5 px-2 py-1.5 rounded-lg ${!stockOk ? "bg-red-50" : "bg-amber-50"}`}>
                        <AlertTriangle className={`w-3 h-3 flex-shrink-0 ${!stockOk ? "text-red-500" : "text-amber-500"}`} />
                        <p className={`text-[10px] font-medium ${!stockOk ? "text-red-600" : "text-amber-600"}`}>
                          {!stockOk ? "Stock por debajo del mínimo" : "Precio no coincide con lista"}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Minus className="w-3 h-3 text-slate-600" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800">{product.stock}</span>
                    <button className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-blue-600" />
                    </button>
                  </div>
                  <button className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${stockOk && product.priceOk ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"}`}>
                    {stockOk && product.priceOk ? <><CheckCircle2 className="w-3 h-3" /> OK</> : <>Guardar</>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 shadow-xl">
        <div className="flex gap-2">
          <button className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 text-sm font-semibold">
            Guardar borrador
          </button>
          <button className="flex-1 py-3 bg-[#1e40af] rounded-xl text-white text-sm font-bold shadow-lg shadow-blue-900/20">
            Completar ✓
          </button>
        </div>
      </div>
    </div>
  );
}
