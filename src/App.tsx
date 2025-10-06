import React, { useState } from "react";
import clsx from "clsx";
import SignUpCliente from "./SignUpCliente";

export default function App() {
  const [tab, setTab] = useState<
    "cliente" | "proveedorProductos" | "proveedorServicios"
  >("cliente");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-[#eaf0ff]">
      <div className="w-[min(800px,95vw)] rounded-3xl bg-white p-12 shadow-xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-[#4a68c6]">PetMatch</h1>
          <p className="text-sm text-gray-600">Registro de usuarios</p>
        </div>

        <nav className="flex mb-6 rounded-xl border bg-gray-50 p-1">
          <button
            onClick={() => setTab("cliente")}
            className={clsx(
              "flex-1 rounded-lg px-4 py-2 text-sm font-medium transition",
              tab === "cliente"
                ? "bg-[#4a68c6] text-white shadow"
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            Cliente
          </button>
          <button
            disabled
            className="flex-1 rounded-lg px-4 py-2 text-sm font-medium text-gray-400 cursor-not-allowed"
          >
            Proveedor de productos
          </button>
          <button
            disabled
            className="flex-1 rounded-lg px-4 py-2 text-sm font-medium text-gray-400 cursor-not-allowed"
          >
            Proveedor de servicios
          </button>
        </nav>

        {tab === "cliente" && <SignUpCliente />}
      </div>
    </div>
  );
}