import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MeasurementForm from '../../src/components/forms/MeasurementForm';

describe('MeasurementForm', () => {
  test('renders the form with initial values', () => {
    render(<MeasurementForm />);
    
    expect(screen.getByLabelText(/paciente/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/área/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/pH/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/hora/i)).toBeInTheDocument();
  });

  test('allows users to input measurement data', () => {
    render(<MeasurementForm />);
    
    fireEvent.change(screen.getByLabelText(/paciente/i), { target: { value: 'María García' } });
    fireEvent.change(screen.getByLabelText(/área/i), { target: { value: 'cuero_cabelludo' } });
    fireEvent.change(screen.getByLabelText(/pH/i), { target: { value: '5.2' } });
    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: '15 de octubre' } });
    fireEvent.change(screen.getByLabelText(/hora/i), { target: { value: '10:30' } });

    expect(screen.getByLabelText(/paciente/i).value).toBe('María García');
    expect(screen.getByLabelText(/área/i).value).toBe('cuero_cabelludo');
    expect(screen.getByLabelText(/pH/i).value).toBe('5.2');
    expect(screen.getByLabelText(/fecha/i).value).toBe('15 de octubre');
    expect(screen.getByLabelText(/hora/i).value).toBe('10:30');
  });

  test('submits the form with correct data', () => {
    const handleSubmit = jest.fn();
    render(<MeasurementForm onSubmit={handleSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/paciente/i), { target: { value: 'María García' } });
    fireEvent.change(screen.getByLabelText(/área/i), { target: { value: 'cuero_cabelludo' } });
    fireEvent.change(screen.getByLabelText(/pH/i), { target: { value: '5.2' } });
    fireEvent.change(screen.getByLabelText(/fecha/i), { target: { value: '15 de octubre' } });
    fireEvent.change(screen.getByLabelText(/hora/i), { target: { value: '10:30' } });
    
    fireEvent.click(screen.getByRole('button', { name: /guardar/i }));

    expect(handleSubmit).toHaveBeenCalledWith({
      paciente: 'María García',
      area: 'cuero_cabelludo',
      ph: '5.2',
      fecha: '15 de octubre',
      hora: '10:30',
    });
  });
});