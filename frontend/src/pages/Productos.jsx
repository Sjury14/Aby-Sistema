import { useState } from "react";

const initialProducts = [
  {
    id: 1,
    nombre: "Solución pH 4.0",
    descripcion: "Solución buffer para calibración",
    precio: 120,
    stock: 15,
  },
  {
    id: 2,
    nombre: "Solución pH 7.0",
    descripcion: "Solución buffer neutra",
    precio: 110,
    stock: 10,
  },
  {
    id: 3,
    nombre: "Electrodo de repuesto",
    descripcion: "Electrodo compatible con medidor",
    precio: 350,
    stock: 5,
  },
];

export default function Productos() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.nombre.toLowerCase().includes(search.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-pink-600 flex items-center gap-2">
          🛒 Productos
        </h1>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto..."
          className="rounded-xl border-2 border-pink-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
        />
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100">
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="products-table">
            <thead>
              <tr className="border-b-2 border-pink-200">
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Nombre
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Descripción
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Precio
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Stock
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-12 text-purple-600">
                    <div className="text-5xl mb-3">🛒</div>
                    No hay productos que coincidan con la búsqueda
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-pink-100 hover:bg-pink-50 transition-all"
                  >
                    <td className="px-4 py-3 font-semibold text-pink-700">
                      {p.nombre}
                    </td>
                    <td className="px-4 py-3 text-purple-600">
                      {p.descripcion}
                    </td>
                    <td className="px-4 py-3 text-purple-600">${p.precio}</td>
                    <td className="px-4 py-3 text-purple-600">{p.stock}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-purple-600 font-semibold">
          Total de productos: {filtered.length}
        </div>
      </div>
    </div>
  );
}
