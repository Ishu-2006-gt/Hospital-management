
export type Role = 'Doctor' | 'Owner';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  ownerId?: string;
  doctorId?: string;
}

export type Species = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Reptile' | 'Other';

export interface Owner {
  id: string;
  name: string;
  phone: string;
  email: string;
  password: string;
  address: string;
  registeredAt: string;
}

export interface Pet {
  id: string;
  ownerId: string;
  name: string;
  species: Species;
  breed: string;
  age: number;
  weight: number;
  gender: 'Male' | 'Female';
  microchipId?: string;
  allergies: string[];
  lastVaccination?: string;
  photoUrl?: string;
}

export interface Appointment {
  id: string;
  petId: string;
  ownerId: string;
  doctorId: string;
  dateTime: string;
  reason: string;
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface MedicalRecord {
  id: string;
  petId: string;
  date: string;
  diagnosis: string;
  symptoms: string;
  treatment: string;
  prescriptions: string[];
  labResults?: string;
  vitalSigns: {
    temp: number;
    heartRate: number;
    respiration: number;
  };
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  expiryDate: string;
  price: number;
  minThreshold: number;
}

export interface Admission {
  id: string;
  petId: string;
  cageNumber: string;
  admittedAt: string;
  dischargedAt?: string;
  reason: string;
  status: 'Critical' | 'Stable' | 'Recovering';
  telemetry?: {
    heartRate: number;
    temp: number;
  };
}

export interface Billing {
  id: string;
  ownerId: string;
  petId: string;
  amount: number;
  status: 'Paid' | 'Unpaid' | 'Pending';
  date: string;
  items: Array<{ description: string; price: number }>;
}

export interface ActivityEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'alert' | 'success';
}

export type ViewState = 
  | 'Dashboard' 
  | 'Owners' 
  | 'Pets' 
  | 'Appointments' 
  | 'Medical' 
  | 'Pharmacy' 
  | 'Hospital' 
  | 'Billing' 
  | 'AI_Assistant'
  | 'Owner_Dashboard'
  | 'Owner_Pets'
  | 'Owner_Appointments'
  | 'Owner_Records'
  | 'Owner_Billing';
