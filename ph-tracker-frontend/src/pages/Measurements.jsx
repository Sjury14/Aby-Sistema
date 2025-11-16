import React, { useState } from "react";
import MeasurementForm from "../components/forms/MeasurementForm";

export default function Measurements() {
  const [measurements, setMeasurements] = useState([]);

  const handleAddMeasurement = (newMeasurement) => {
    setMeasurements((prevMeasurements) => [...prevMeasurements, newMeasurement]);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-2">
        📝 Registro de Mediciones
      </h1>
      <p className="text-purple-700 text-sm font-semibold mb-6">
        Registra los niveles de pH
      </p>
      <MeasurementForm onAddMeasurement={handleAddMeasurement} />
      <div className="mt-6">
        <h2 className="text-lg font-bold text-pink-600 mb-4">Mediciones Registradas</h2>
        <ul className="space-y-2">
          {measurements.map((measurement, index) => (
            <li key={index} className="text-purple-700">
              {`Paciente: ${measurement.paciente}, Área: ${measurement.area}, pH: ${measurement.ph}, Fecha: ${measurement.fecha}, Hora: ${measurement.hora}`}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}