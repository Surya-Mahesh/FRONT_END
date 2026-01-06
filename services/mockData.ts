
import { User, UserRole, Patient, MedicalRecord, MedicalRecordType } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'System Admin', email: 'admin@medfolio.com', role: UserRole.ADMIN, status: 'Active' },
  { id: '2', name: 'Dr. Sarah Connor', email: 'sarah@medfolio.com', role: UserRole.DOCTOR, specialization: 'Cardiology', status: 'Active' },
  { id: '3', name: 'Dr. James Smith', email: 'james@medfolio.com', role: UserRole.DOCTOR, specialization: 'General Physician', status: 'Active' },
];

export const mockPatients: Patient[] = [
  { id: 'P-1001', name: 'John Doe', age: 45, gender: 'Male', bloodGroup: 'O+', contact: '555-0101', createdAt: '2023-10-01' },
  { id: 'P-1002', name: 'Jane Miller', age: 32, gender: 'Female', bloodGroup: 'A-', contact: '555-0102', createdAt: '2023-11-15' },
  { id: 'P-1003', name: 'Robert Wilson', age: 67, gender: 'Male', bloodGroup: 'B+', contact: '555-0103', createdAt: '2024-01-20' },
];

export const mockRecords: MedicalRecord[] = [
  { id: 'R-001', patientId: 'P-1001', doctorId: '2', doctorName: 'Dr. Sarah Connor', type: MedicalRecordType.VISIT, diagnosis: 'Hypertension', prescription: 'Lisinopril 10mg', notes: 'Patient reports mild headaches.', visitDate: '2023-12-10' },
  { id: 'R-002', patientId: 'P-1001', doctorId: '3', doctorName: 'Dr. James Smith', type: MedicalRecordType.BLOOD_TEST, diagnosis: 'Normal CBC', prescription: 'Vitamin D Supplements', notes: 'Iron levels slightly low.', visitDate: '2024-01-05' },
  { id: 'R-003', patientId: 'P-1002', doctorId: '2', doctorName: 'Dr. Sarah Connor', type: MedicalRecordType.MRI, diagnosis: 'Arrythmia Detected', prescription: 'Metoprolol 25mg', notes: 'MRI shows no structural defects.', visitDate: '2024-02-14', reportFile: 'mri_scan_p1002.pdf' },
  { id: 'R-004', patientId: 'P-1003', doctorId: '3', doctorName: 'Dr. James Smith', type: MedicalRecordType.VISIT, diagnosis: 'Hypertension', prescription: 'Amlodipine 5mg', notes: 'Start daily exercise.', visitDate: '2024-03-01' },
];
