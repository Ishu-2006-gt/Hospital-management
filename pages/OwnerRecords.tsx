
import React from 'react';
import { ClipboardList, FileText, Download } from 'lucide-react';
import { MedicalRecord, Pet, User } from '../types';

interface OwnerRecordsProps {
  medicalRecords: MedicalRecord[];
  pets: Pet[];
  user: User;
}

const OwnerRecords: React.FC<OwnerRecordsProps> = ({ medicalRecords, pets, user }) => {
  const myPetIds = pets.filter(p => p.ownerId === user.ownerId).map(p => p.id);
  const myRecords = medicalRecords.filter(r => myPetIds.includes(r.petId));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Medical History</h1>
      {myRecords.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
          <ClipboardList className="mx-auto text-slate-200 mb-4" size={48} />
          <p className="text-slate-500">No medical records available yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {myRecords.map(record => {
            const pet = pets.find(p => p.id === record.petId);
            return (
              <div key={record.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:border-blue-200 transition-colors">
                 <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                       <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FileText size={20} /></div>
                       <div>
                          <h4 className="font-bold">{pet?.name}'s Consultation</h4>
                          <p className="text-xs text-slate-500">{record.date}</p>
                       </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-blue-600"><Download size={20} /></button>
                 </div>
                 <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-700">Diagnosis:</p>
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{record.diagnosis}</p>
                 </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OwnerRecords;
