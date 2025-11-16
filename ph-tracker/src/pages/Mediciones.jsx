import React, { useState } from "react";
import { useMediciones } from "../hooks/useMediciones";
import ActivityCard from "../components/ActivityCard";
import PlaceholderSection from "../components/PlaceholderSection";

export default function Mediciones() {
  const { mediciones, addMedicion, deleteMedicion } = useMediciones();
  const [form, setForm] = useState({
    paciente: "",
    area: "cuero_cabelludo",
    ph: "",
    fecha: "",
    hora: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.paciente.trim()) {
      return setError("Ingresa el nombre del paciente.");
    }
    if (!form.ph || isNaN(form.ph) || form.ph < 0 || form.ph > 14) {
      return setError("El pH debe ser un número entre 0 y 14.");
    }

    addMedicion(form);
    setForm({ paciente: "", area: "cuero_cabelludo", ph: "", fecha: "", hora: "" });
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-4">📝 Registro de Mediciones</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <input
          name="paciente"
          value={form.paciente}
          onChange={handleChange}
          placeholder="Nombre del paciente"
          className="border border-pink-200 rounded-lg px-3 py-2"
        />
        <select
          name="area"
          value={form.area}
          onChange={handleChange}
          className="border border-pink-200 rounded-lg px-3 py-2"
        >
          <option value="cuero_cabelludo">Cuero Cabelludo</option>
          <option value="rostro">Rostro</option>
        </select>
        <input
          name="ph"
          type="number"
          value={form.ph}
          onChange={handleChange}
          placeholder="pH"
          className="border border-pink-200 rounded-lg px-3 py-2"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            name="fecha"
            type="date"
            value={form.fecha}
            onChange={handleChange}
            className="border border-pink-200 rounded-lg px-3 py-2"
          />
          <input
            name="hora"
            type="time"
            value={form.hora}
            onChange={handleChange}
            className="border border-pink-200 rounded-lg px-3 py-2"
          />
        </div>
        {error && <div className="text-red-600">{error}</div>}
        <button type="submit" className="bg-pink-600 text-white rounded-lg px-4 py-2">
          Guardar
        </button>
      </form>

      <h2 className="text-pink-600 font-bold mt-6">Últimas Mediciones</h2>
      {mediciones.length === 0 ? (
        <PlaceholderSection
          icon="📋"
          title="No hay mediciones registradas"
          description="Agrega nuevas mediciones para verlas aquí."
        />
      ) : (
        <div className="mt-4 space-y-2">
          {mediciones.map((medicion) => (
            <ActivityCard
              key={medicion.id}
              paciente={medicion.paciente}
              area={medicion.area}
              ph={medicion.ph}
              hora={`${medicion.fecha} ${medicion.hora}`}
              onDelete={() => deleteMedicion(medicion.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}