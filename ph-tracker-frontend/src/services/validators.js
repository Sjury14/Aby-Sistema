export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePHLevel = (ph) => {
  return ph >= 0 && ph <= 14;
};

export const validateRequiredField = (value) => {
  return value.trim() !== '';
};

export const validateMeasurementForm = (data) => {
  const errors = {};
  
  if (!validateRequiredField(data.paciente)) {
    errors.paciente = "El campo paciente es obligatorio.";
  }
  
  if (!validatePHLevel(data.ph)) {
    errors.ph = "El pH debe estar entre 0 y 14.";
  }
  
  if (!validateRequiredField(data.area)) {
    errors.area = "El campo área es obligatorio.";
  }
  
  return errors;
};

export const validateUserForm = (data) => {
  const errors = {};
  
  if (!validateRequiredField(data.name)) {
    errors.name = "El nombre es obligatorio.";
  }
  
  if (!validateEmail(data.email)) {
    errors.email = "El correo electrónico no es válido.";
  }
  
  if (!validateRequiredField(data.role)) {
    errors.role = "El rol es obligatorio.";
  }
  
  return errors;
};

export const validatePatientForm = (data) => {
  const errors = {};
  
  if (!validateRequiredField(data.name)) {
    errors.name = "El nombre del paciente es obligatorio.";
  }
  
  return errors;
};