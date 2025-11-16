export const validatePH = (ph) => {
  const phNum = parseFloat(ph.replace(',', '.'));
  if (isNaN(phNum)) {
    return "El pH debe ser numérico (ej. 5.3 o 5,3).";
  }
  if (phNum < 0 || phNum > 14) {
    return "El pH debe estar entre 0 y 14.";
  }
  return null;
};

export const validatePacienteName = (name) => {
  if (!name.trim()) {
    return "Ingresa el nombre del paciente.";
  }
  return null;
};