import axios from 'axios';
import API_BASE_URL from '../config';

export interface Employee {
  id: string;
  name: string;
  designation: string;
  department: string;
  salary: number | string;
}

export const fetchEmployees = async (): Promise<Employee[]> => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const createEmployee = async (employee: Omit<Employee, 'id'>): Promise<Employee> => {
  const response = await axios.post(API_BASE_URL, employee);
  return response.data;
};

export const updateEmployee = async (id: string, employee: Omit<Employee, 'id'>): Promise<Employee> => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};