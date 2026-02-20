
import { Owner, Pet, Appointment, Medicine, Admission, Billing } from './types';

export const INITIAL_OWNERS: Owner[] = [
  { id: 'o1', name: 'John Doe', phone: '+1 234 567 890', email: 'john@example.com', password: 'john123', address: '123 Bark Lane', registeredAt: '2023-10-01' },
  { id: 'o2', name: 'Sarah Wilson', phone: '+1 987 654 321', email: 'sarah@example.com', password: 'sarah123', address: '456 Meow Street', registeredAt: '2023-11-15' },
];

export const INITIAL_PETS: Pet[] = [
  { id: 'p1', ownerId: 'o1', name: 'Buddy', species: 'Dog', breed: 'Golden Retriever', age: 3, weight: 32.5, gender: 'Male', microchipId: 'MC-98123', allergies: ['Wheat'], lastVaccination: '2024-01-10' },
  { id: 'p2', ownerId: 'o1', name: 'Milo', species: 'Cat', breed: 'Persian', age: 2, weight: 4.2, gender: 'Male', allergies: [], lastVaccination: '2024-02-15' },
  { id: 'p3', ownerId: 'o2', name: 'Luna', species: 'Dog', breed: 'Husky', age: 5, weight: 25.0, gender: 'Female', allergies: ['Chicken'], lastVaccination: '2023-12-05' },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'a1', petId: 'p1', ownerId: 'o1', doctorId: 'd1', dateTime: '2024-05-20T10:00:00', reason: 'Annual Checkup', status: 'Scheduled' },
  { id: 'a2', petId: 'p3', ownerId: 'o2', doctorId: 'd2', dateTime: '2024-05-21T14:30:00', reason: 'Skin Irritation', status: 'Confirmed' },
];

export const INITIAL_MEDICINES: Medicine[] = [
  { id: 'm1', name: 'Amoxicillin 250mg', category: 'Antibiotic', stock: 450, unit: 'Tablets', expiryDate: '2025-12-30', price: 1.5, minThreshold: 50 },
  { id: 'm2', name: 'Rabies Vaccine', category: 'Vaccine', stock: 25, unit: 'Vials', expiryDate: '2024-08-15', price: 25, minThreshold: 10 },
  { id: 'm3', name: 'Bravecto (Large Dog)', category: 'Parasiticide', stock: 8, unit: 'Chews', expiryDate: '2026-01-20', price: 65, minThreshold: 10 },
];

export const INITIAL_ADMISSIONS: Admission[] = [
  { id: 'adm1', petId: 'p2', cageNumber: 'C-04', admittedAt: '2024-05-18T09:00:00', reason: 'Post-Surgery Monitoring', status: 'Stable' },
];

export const INITIAL_BILLING: Billing[] = [
  { id: 'b1', ownerId: 'o1', petId: 'p1', amount: 85.0, status: 'Paid', date: '2024-05-10', items: [{ description: 'Checkup', price: 50 }, { description: 'Vaccine', price: 35 }] },
];
