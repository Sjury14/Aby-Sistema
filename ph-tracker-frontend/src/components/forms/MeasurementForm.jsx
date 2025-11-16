import React, { useState } from "react";

export default function MeasurementForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    paciente: "",
    area: "cuero_cabelludo",
    ph: "",
    fecha: new Date().toISOString().split("T")[0],
    hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      paciente: "",
      area: "cuero_cabelludo",
      ph: "",
      fecha: new Date().toISOString().split("T")[0],
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">📝 Registro de Mediciones</h2>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="paciente">Paciente</label>
        <input
          type="text"
          name="paciente"
          id="paciente"
          value={formData.paciente}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="area">Área</label>
        <select
          name="area"
          id="area"
          value={formData.area}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="cuero_cabelludo">Cuero Cabelludo</option>
          <option value="rostro">Rostro</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="ph">pH</label>
        <input
          type="number"
          name="ph"
          id="ph"
          value={formData.ph}
          onChange={handleChange}
          required
          step="0.1"
          min="0"
          max="14"
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="fecha">Fecha</label>
        <input
          type="date"
          name="fecha"
          id="fecha"
          value={formData.fecha}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="hora">Hora</label>
        <input
          type="time"
          name="hora"
          id="hora"
          value={formData.hora}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        />
      </div>
      <button type="submit" className="w-full py-2 bg-gradient-to-r from-pink-600 to-pink-100 text-white rounded-xl font-bold hover:shadow-lg transition-all">
        Registrar Mediciones
      </button>
    </form>
  );
}