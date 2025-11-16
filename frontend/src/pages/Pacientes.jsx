import React, { useState, useEffect } from "react";

// No hay pacientes por defecto, solo array vacío
function getLocalPatients() {
  const saved = localStorage.getItem("phtracker_patients");
  return saved ? JSON.parse(saved) : [];
}

export default function Pacientes() {
  const [patients, setPatients] = useState(getLocalPatients());
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // 'add', 'edit', 'view'
  const [formData, setFormData] = useState({});
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Persistencia en localStorage
  useEffect(() => {
    localStorage.setItem("phtracker_patients", JSON.stringify(patients));
  }, [patients]);

  // Filtrado en tiempo real
  const filteredPatients = patients.filter((p) =>
    [p.nombre, p.email, p.diagnostico]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Abrir modal para agregar
  const handleAdd = () => {
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      sexo: "",
      fechaNacimiento: "",
      diagnostico: "",
      notas: "",
    });
    setModalMode("add");
    setShowModal(true);
  };

  // Abrir modal para editar
  const handleEdit = (patient) => {
    setFormData({ ...patient });
    setModalMode("edit");
    setShowModal(true);
  };

  // Abrir modal para ver detalles
  const handleView = (patient) => {
    setSelectedPatient(patient);
    setModalMode("view");
    setShowModal(true);
  };

  // Eliminar paciente
  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este paciente?")) {
      setPatients((arr) => arr.filter((p) => p.id !== id));
    }
  };

  // Guardar paciente (agregar o editar)
  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.sexo || !formData.fechaNacimiento) {
      alert("Nombre, sexo y fecha de nacimiento son obligatorios.");
      return;
    }
    if (modalMode === "add") {
      const newPatient = {
        ...formData,
        id: Math.max(0, ...patients.map((p) => p.id)) + 1,
        fechaRegistro: new Date().toISOString().slice(0, 10),
      };
      setPatients((arr) => [...arr, newPatient]);
    } else if (modalMode === "edit") {
      setPatients((arr) =>
        arr.map((p) => (p.id === formData.id ? { ...formData } : p))
      );
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-pink-600 flex items-center gap-2">
          👤 Gestión de Pacientes
        </h1>
        <button
          className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md hover:from-pink-600 hover:to-fuchsia-700 flex items-center gap-2"
          onClick={handleAdd}
        >
          <span className="text-lg">➕</span> Nuevo paciente
        </button>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100">
        <div className="mb-4 flex items-center gap-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre, email o diagnóstico..."
            className="rounded-xl border-2 border-pink-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="patients-table">
            <thead>
              <tr className="border-b-2 border-pink-200">
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Nombre
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Email
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Teléfono
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Sexo
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Fecha de nacimiento
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Diagnóstico
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-purple-600">
                    <div className="text-5xl mb-3">👤</div>
                    No hay pacientes registrados
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-pink-100 hover:bg-pink-50 transition-all"
                  >
                    <td className="px-4 py-3 font-semibold text-pink-700">
                      {p.nombre}
                    </td>
                    <td className="px-4 py-3 text-purple-600">{p.email}</td>
                    <td className="px-4 py-3 text-purple-600">{p.telefono}</td>
                    <td className="px-4 py-3 text-purple-600">{p.sexo}</td>
                    <td className="px-4 py-3 text-purple-600">
                      {p.fechaNacimiento}
                    </td>
                    <td className="px-4 py-3 text-purple-600">
                      {p.diagnostico}
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        aria-label="Ver paciente"
                        className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-pink-700"
                        onClick={() => handleView(p)}
                      >
                        👁️
                      </button>
                      <button
                        aria-label="Editar paciente"
                        className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-pink-700"
                        onClick={() => handleEdit(p)}
                      >
                        ✏️
                      </button>
                      <button
                        aria-label="Eliminar paciente"
                        className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-pink-700"
                        onClick={() => handleDelete(p.id)}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 text-sm text-purple-600 font-semibold">
          Total de pacientes: {filteredPatients.length}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm flex items-center justify-center">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-pink-200 p-6">
            {modalMode === "view" ? (
              <>
                <h2 className="text-2xl font-bold text-pink-600 mb-6">
                  👁️ Detalles del Paciente
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <b>Nombre:</b> {selectedPatient.nombre}
                  </div>
                  <div>
                    <b>Email:</b> {selectedPatient.email}
                  </div>
                  <div>
                    <b>Teléfono:</b> {selectedPatient.telefono}
                  </div>
                  <div>
                    <b>Sexo:</b> {selectedPatient.sexo}
                  </div>
                  <div>
                    <b>Fecha de nacimiento:</b>{" "}
                    {selectedPatient.fechaNacimiento}
                  </div>
                  <div>
                    <b>Diagnóstico:</b> {selectedPatient.diagnostico}
                  </div>
                  <div className="md:col-span-2">
                    <b>Notas:</b> {selectedPatient.notas || "—"}
                  </div>
                  <div>
                    <b>Fecha de registro:</b> {selectedPatient.fechaRegistro}
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    className="px-6 py-3 rounded-2xl bg-pink-100 text-pink-700 font-bold hover:bg-pink-200 transition-all"
                    onClick={() => setShowModal(false)}
                  >
                    Cerrar
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-pink-600 mb-6">
                  {modalMode === "add"
                    ? "➕ Nuevo Paciente"
                    : "✏️ Editar Paciente"}
                </h2>
                <form
                  onSubmit={handleSave}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
                >
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      value={formData.nombre || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, nombre: e.target.value })
                      }
                      required
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="text"
                      value={formData.telefono || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, telefono: e.target.value })
                      }
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Sexo *
                    </label>
                    <select
                      value={formData.sexo || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, sexo: e.target.value })
                      }
                      required
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    >
                      <option value="">Selecciona</option>
                      <option value="Femenino">Femenino</option>
                      <option value="Masculino">Masculino</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Fecha de nacimiento *
                    </label>
                    <input
                      type="date"
                      value={formData.fechaNacimiento || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          fechaNacimiento: e.target.value,
                        })
                      }
                      required
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Diagnóstico
                    </label>
                    <input
                      type="text"
                      value={formData.diagnostico || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          diagnostico: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-purple-700 mb-2">
                      Notas
                    </label>
                    <textarea
                      value={formData.notas || ""}
                      onChange={(e) =>
                        setFormData({ ...formData, notas: e.target.value })
                      }
                      maxLength={300}
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 bg-white resize-none"
                      rows={2}
                    />
                    <p className="text-xs text-purple-600 mt-1 font-semibold">
                      {(formData.notas || "").length}/300 caracteres
                    </p>
                  </div>
                </form>
                <div className="flex gap-3 justify-end border-t-2 border-pink-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 rounded-2xl bg-pink-100 text-pink-700 font-bold hover:bg-pink-200 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    onClick={handleSave}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold hover:shadow-lg transition-all"
                  >
                    Guardar
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
