import { useState } from "react";
import { getRecommendations } from "../services/chatgptService";

export default function Recomendaciones() {
  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [patientInput, setPatientInput] = useState("");

  const handleGenerateRecommendations = async () => {
    if (!patientInput.trim()) {
      alert("Por favor, ingresa datos del paciente");
      return;
    }
    setLoading(true);
    try {
      const data = await getRecommendations({ description: patientInput });
      setRecommendations(data.recommendations);
    } catch (error) {
      setRecommendations(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 p-8">
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
        <h1 className="text-3xl font-bold text-pink-600 flex items-center gap-2">
          💡 Recomendaciones con IA
        </h1>
        <p className="text-purple-600 mt-2">
          Obtén recomendaciones dermatológicas personalizadas
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100 space-y-4">
        <div>
          <label className="block text-sm font-bold text-purple-700 mb-2">
            Describe los síntomas del paciente
          </label>
          <textarea
            value={patientInput}
            onChange={(e) => setPatientInput(e.target.value)}
            placeholder="Ej: Paciente de 35 años con enrojecimiento en mejillas, picazón intensa, piel seca..."
            className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none"
            rows="6"
          />
        </div>

        <button
          onClick={handleGenerateRecommendations}
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-bold py-3 rounded-xl hover:shadow-lg disabled:opacity-50 transition-all"
        >
          {loading
            ? "⏳ Generando recomendaciones..."
            : "✨ Generar Recomendaciones"}
        </button>

        {recommendations && (
          <div className="bg-pink-50 border-2 border-pink-200 rounded-xl p-4 mt-6">
            <h3 className="font-bold text-pink-700 mb-3">
              📋 Recomendaciones:
            </h3>
            <p className="text-purple-700 whitespace-pre-wrap leading-relaxed">
              {recommendations}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
