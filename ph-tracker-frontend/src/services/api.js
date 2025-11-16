import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Function to get all measurements
export const getMeasurements = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/mediciones`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching measurements: ' + error.message);
  }
};

// Function to create a new measurement
export const createMeasurement = async (measurementData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/mediciones`, measurementData);
    return response.data;
  } catch (error) {
    throw new Error('Error creating measurement: ' + error.message);
  }
};

// Function to get all patients
export const getPatients = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/pacientes`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching patients: ' + error.message);
  }
};

// Function to create a new patient
export const createPatient = async (patientData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/pacientes`, patientData);
    return response.data;
  } catch (error) {
    throw new Error('Error creating patient: ' + error.message);
  }
};

// Function to get all users (admin only)
export const getUsers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/usuarios`);
    return response.data;
  } catch (error) {
    throw new Error('Error fetching users: ' + error.message);
  }
};

// Function to create a new user (admin only)
export const createUser = async (userData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/usuarios`, userData);
    return response.data;
  } catch (error) {
    throw new Error('Error creating user: ' + error.message);
  }
};