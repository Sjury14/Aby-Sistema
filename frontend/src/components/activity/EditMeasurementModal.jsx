import React, { useState, useEffect } from "react";

export default function EditMeasurementModal({
  isOpen,
  measurement,
  onSave,
  onCancel,
  loading = false,
}) {
  const [form, setForm] = useState({
    paciente: "",
    area: "cuero_cabelludo",
    ph: "",
    fecha: "",
    hora: "",
    notas: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen && measurement) {
      setForm({
        paciente: measurement.paciente || "",
        area: measurement.area || "cuero_cabelludo",
        ph: measurement.ph || "",
        fecha: measurement.fecha || "",
        hora: measurement.hora || "",
        notas: measurement.notas || "",
      });
      setErrors({});
    }
  }, [isOpen, measurement]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    if (isOpen) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, loading, onCancel]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((e) => ({ ...e, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const phNum = Number(form.ph);

    if (!form.paciente.trim()) {
      newErrors.paciente = "El paciente es requerido";
    }
    if (Number.isNaN(phNum) || phNum < 0 || phNum > 14) {
      newErrors.ph = "El pH debe estar entre 0 y 14";
    }
    if (!form.fecha) {
      newErrors.fecha = "La fecha es requerida";
    }
    if (!form.hora) {
      newErrors.hora = "La hora es requerida";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSave({
        ...measurement,
        ...form,
        ph: Number(form.ph),
      });
    }
  };

  if (!isOpen) return null;

  const isValid = Object.keys(errors).length === 0;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
        onClick={onCancel}
        role="presentation"
      />
      <div className="fixed z-50 inset-0 grid place-items-center p-4">
        <div
          className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-pink-200 p-6 max-h-[90vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          data-testid="edit-modal"
          aria-labelledby="edit-modal-title"
        >
          <h2
            id="edit-modal-title"
            className="text-3xl font-bold text-pink-600 mb-6"
          >
            ✏️ Editar Medición
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
          >
            {/* Paciente (readonly) */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-purple-700 mb-2">
                Paciente
              </label>
              <input
                type="text"
                value={form.paciente}
                readOnly
                className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            {/* Área */}
            <div>
              <label className="block text-sm font-bold text-purple-700 mb-2">
                Área
              </label>
              <select
                name="area"
                value={form.area}
                onChange={handleChange}
                className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white"
              >
                <option value="cuero_cabelludo">🧴 Cuero Cabelludo</option>
                <option value="rostro">✨ Rostro</option>
              </select>
            </div>

            {/* pH */}
            <div>
              <label className="block text-sm font-bold text-purple-700 mb-2">
                pH
              </label>
              <input
                type="number"
                name="ph"
                value={form.ph}
                onChange={handleChange}
                min="0"
                max="14"
                step="0.01"
                className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 bg-white ${
                  errors.ph
                    ? "border-red-500 focus:ring-red-400"
                    : "border-pink-300 focus:ring-pink-400"
                }`}
                placeholder="5.50"
              />
              {errors.ph && (
                <p className="text-xs text-red-600 font-semibold mt-1">
                  ❌ {errors.ph}
                </p>
              )}
              <p className="text-xs text-cyan-600 font-semibold mt-1">
                ℹ️ Rango válido: 0–14
              </p>
            </div>

            {/* Fecha */}
            <div>
              <label className="block text-sm font-bold text-purple-700 mb-2">
                Fecha
              </label>
              <input
                type="date"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 bg-white ${
                  errors.fecha
                    ? "border-red-500 focus:ring-red-400"
                    : "border-pink-300 focus:ring-pink-400"
                }`}
              />
              {errors.fecha && (
                <p className="text-xs text-red-600 font-semibold mt-1">
                  ❌ {errors.fecha}
                </p>
              )}
            </div>

            {/* Hora */}
            <div>
              <label className="block text-sm font-bold text-purple-700 mb-2">
                Hora
              </label>
              <input
                type="time"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 bg-white ${
                  errors.hora
                    ? "border-red-500 focus:ring-red-400"
                    : "border-pink-300 focus:ring-pink-400"
                }`}
              />
              {errors.hora && (
                <p className="text-xs text-red-600 font-semibold mt-1">
                  ❌ {errors.hora}
                </p>
              )}
            </div>

            {/* Notas */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-purple-700 mb-2">
                Notas
              </label>
              <textarea
                name="notas"
                value={form.notas}
                onChange={handleChange}
                maxLength="300"
                className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white resize-none"
                placeholder="Observaciones adicionales..."
                rows="3"
              />
              <p className="text-xs text-purple-600 mt-1 font-semibold">
                {form.notas.length}/300 caracteres
              </p>
            </div>
          </form>

          {/* Buttons */}
          <div className="flex gap-3 justify-end border-t-2 border-pink-200 pt-6">
            <button
              onClick={onCancel}
              disabled={loading}
              className="px-6 py-3 rounded-2xl bg-pink-100 text-pink-700 font-bold hover:bg-pink-200 transition-all disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !isValid}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              {loading ? "⏳" : "💾"} {loading ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
