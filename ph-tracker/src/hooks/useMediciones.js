import { useEffect, useState } from "react";

export default function useMediciones() {
  const [mediciones, setMediciones] = useState(() => {
    try {
      const saved = localStorage.getItem("mediciones");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("mediciones", JSON.stringify(mediciones));
  }, [mediciones]);

  const addMedicion = (newMedicion) => {
    setMediciones((prev) => [...prev, newMedicion]);
  };

  const deleteMedicion = (id) => {
    setMediciones((prev) => prev.filter((medicion) => medicion.id !== id));
  };

  const getStatistics = () => {
    const total = mediciones.length;
    const uniquePatients = new Set(mediciones.map((m) => m.paciente)).size;
    const avgPH =
      total > 0
        ? (
            mediciones.reduce((sum, m) => sum + Number(m.ph || 0), 0) / total
          ).toFixed(2)
        : "—";

    return { total, uniquePatients, avgPH };
  };

  return {
    mediciones,
    addMedicion,
    deleteMedicion,
    getStatistics,
  };
}