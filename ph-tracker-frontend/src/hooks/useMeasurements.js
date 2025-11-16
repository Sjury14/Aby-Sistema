import { useState, useEffect } from "react";
import api from "../services/api";

const useMeasurements = () => {
  const [measurements, setMeasurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMeasurements = async () => {
    try {
      setLoading(true);
      const response = await api.get("/measurements");
      setMeasurements(response.data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const addMeasurement = async (newMeasurement) => {
    try {
      const response = await api.post("/measurements", newMeasurement);
      setMeasurements((prev) => [...prev, response.data]);
    } catch (err) {
      setError(err);
    }
  };

  const deleteMeasurement = async (id) => {
    try {
      await api.delete(`/measurements/${id}`);
      setMeasurements((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err);
    }
  };

  useEffect(() => {
    fetchMeasurements();
  }, []);

  return { measurements, loading, error, addMeasurement, deleteMeasurement };
};

export default useMeasurements;