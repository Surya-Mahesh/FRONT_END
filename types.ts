
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR'
}

export enum MedicalRecordType {
  VISIT = 'General Visit',
  BLOOD_TEST = 'Blood Test',
  MRI = 'MRI Scan',
  CT_SCAN = 'CT Scan',
  XRAY = 'X-Ray',
  ULTRASOUND = 'Ultrasound'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  specialization?: string;
  status?: 'Active' | 'On Leave' | 'Inactive';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  contact: string;
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  type: MedicalRecordType;
  diagnosis: string;
  prescription: string;
  notes: string;
  visitDate: string;
  reportFile?: string; // Base64 or URL
}

export interface AppState {
  currentUser: User | null;
  isAuthenticated: boolean;
}
