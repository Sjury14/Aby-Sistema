import React, { useState } from "react";
import PatientForm from "../components/forms/PatientForm";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPatient, setCurrentPatient] = useState(null);

  const handleAddPatient = (patient) => {
    setPatients([...patients, patient]);
  };

  const handleEditPatient = (patient) => {
    setPatients(
      patients.map((p) => (p.id === patient.id ? patient : p))
    );
    setIsEditing(false);
    setCurrentPatient(null);
  };

  const handleDeletePatient = (id) => {
    setPatients(patients.filter((patient) => patient.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-2">
        👤 Gestión de Pacientes
      </h1>
      <p className="text-purple-700 text-sm font-semibold mb-6">
        Administra la información de tus pacientes
      </p>
      <PatientForm
        onAddPatient={handleAddPatient}
        onEditPatient={handleEditPatient}
        isEditing={isEditing}
        currentPatient={currentPatient}
      />
      <div className="mt-6">
        <h2 className="text-lg font-bold text-pink-600 mb-4">Lista de Pacientes</h2>
        <ul className="space-y-2">
          {patients.map((patient) => (
            <li key={patient.id} className="flex justify-between items-center bg-gray-100 p-4 rounded-lg">
              <div>
                <h3 className="font-semibold">{patient.name}</h3>
                <p className="text-sm text-gray-600">{patient.email}</p>
              </div>
              <div>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setCurrentPatient(patient);
                  }}
                  className="text-blue-500 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDeletePatient(patient.id)}
                  className="text-red-500 hover:underline"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}