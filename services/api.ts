
import { User, Patient, MedicalRecord, UserRole, MedicalRecordType } from '../types';
import { mockUsers, mockPatients, mockRecords } from './mockData';

// Simulated DB logic
const getDB = <T,>(key: string, initial: T[]): T[] => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(data);
};

const setDB = <T,>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const api = {
  // Auth
  login: async (email: string, pass: string): Promise<User> => {
    const users = getDB('users', mockUsers);
    const user = users.find(u => u.email === email);
    if (!user) throw new Error('Invalid credentials');
    return user;
  },

  // Doctors
  getDoctors: async (): Promise<User[]> => {
    const users = getDB('users', mockUsers);
    return users.filter(u => u.role === UserRole.DOCTOR);
  },

  createDoctor: async (data: Partial<User>): Promise<User> => {
    const users = getDB('users', mockUsers);
    const newUser: User = {
      id: `D-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      name: data.name || '',
      email: data.email || '',
      role: UserRole.DOCTOR,
      specialization: data.specialization || 'General Physician',
      status: 'Active'
    };
    setDB('users', [...users, newUser]);
    return newUser;
  },

  updateDoctor: async (id: string, data: Partial<User>): Promise<User> => {
    const users = getDB('users', mockUsers);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('Doctor not found');
    const updatedUser = { ...users[index], ...data };
    const newUsers = [...users];
    newUsers[index] = updatedUser;
    setDB('users', newUsers);
    return updatedUser;
  },

  // Patients
  getPatients: async (): Promise<Patient[]> => {
    return getDB('patients', mockPatients);
  },

  getPatientById: async (id: string): Promise<Patient | undefined> => {
    const patients = await api.getPatients();
    return patients.find(p => p.id === id);
  },

  createPatient: async (data: Omit<Patient, 'id' | 'createdAt'>): Promise<Patient> => {
    const patients = getDB('patients', mockPatients);
    const newPatient: Patient = {
      ...data,
      id: `P-${Math.floor(Math.random() * 9000) + 1000}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setDB('patients', [...patients, newPatient]);
    return newPatient;
  },

  // Medical Records
  getRecordsByPatientId: async (patientId: string): Promise<MedicalRecord[]> => {
    const records = getDB('records', mockRecords);
    return records.filter(r => r.patientId === patientId).sort((a, b) => 
      new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
    );
  },

  getRecordsByDoctorId: async (doctorId: string): Promise<MedicalRecord[]> => {
    const records = getDB('records', mockRecords);
    return records.filter(r => r.doctorId === doctorId).sort((a, b) => 
      new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()
    );
  },

  createRecord: async (record: Omit<MedicalRecord, 'id'>): Promise<MedicalRecord> => {
    const records = getDB('records', mockRecords);
    const newRecord: MedicalRecord = {
      ...record,
      id: `R-${Math.floor(Math.random() * 9000) + 1000}`,
    };
    setDB('records', [...records, newRecord]);
    return newRecord;
  },

  getAllRecords: async (): Promise<MedicalRecord[]> => {
    return getDB('records', mockRecords);
  }
};
