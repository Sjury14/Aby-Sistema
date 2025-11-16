const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export async function getRecommendations(patientData) {
  if (!OPENAI_API_KEY) {
    return {
      recommendations:
        "Error: API key de OpenAI no configurada. Agrega VITE_OPENAI_API_KEY en .env.local",
    };
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "Eres un dermatólogo experto. Proporciona recomendaciones basadas en los datos del paciente.",
          },
          {
            role: "user",
            content: `Paciente: ${JSON.stringify(
              patientData
            )}. Proporciona recomendaciones dermatológicas.`,
          },
        ],
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error?.message || "Error al llamar a OpenAI API"
      );
    }

    const data = await response.json();
    return {
      recommendations:
        data.choices[0]?.message?.content || "Sin recomendaciones",
    };
  } catch (error) {
    console.error("Error ChatGPT:", error);
    return {
      recommendations: `Error: ${error.message}`,
    };
  }
}
