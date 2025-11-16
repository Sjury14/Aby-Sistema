import React, { useState } from "react";

export default function PatientForm({ onSubmit }) {
  const [patientData, setPatientData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    medicalHistory: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatientData({ ...patientData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(patientData);
    setPatientData({
      name: "",
      email: "",
      age: "",
      gender: "",
      medicalHistory: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-4">👤 Registro de Paciente</h1>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="name">Nombre</label>
        <input
          type="text"
          name="name"
          id="name"
          value={patientData.name}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="email">Correo Electrónico</label>
        <input
          type="email"
          name="email"
          id="email"
          value={patientData.email}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="age">Edad</label>
        <input
          type="number"
          name="age"
          id="age"
          value={patientData.age}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="gender">Género</label>
        <select
          name="gender"
          id="gender"
          value={patientData.gender}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        >
          <option value="">Seleccione</option>
          <option value="male">Masculino</option>
          <option value="female">Femenino</option>
          <option value="other">Otro</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="medicalHistory">Historial Médico</label>
        <textarea
          name="medicalHistory"
          id="medicalHistory"
          value={patientData.medicalHistory}
          onChange={handleChange}
          rows="4"
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <button type="submit" className="w-full py-2 bg-gradient-to-r from-pink-600 to-pink-100 text-white rounded-xl font-bold hover:shadow-lg transition-all">
        Registrar Paciente
      </button>
    </form>
  );
}