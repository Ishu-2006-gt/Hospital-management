
import React, { useState } from 'react';
import { Stethoscope, Sparkles, Send, BrainCircuit, History, Info, Activity } from 'lucide-react';
import { getDiagnosticSummary } from '../services/geminiService';
import { Pet, MedicalRecord } from '../types';

interface MedicalProps {
  pets: Pet[];
  onSaveRecord: (record: MedicalRecord) => void;
  medicalRecords: MedicalRecord[];
}

const Medical: React.FC<MedicalProps> = ({ pets, onSaveRecord, medicalRecords }) => {
  const [selectedPetId, setSelectedPetId] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleAnalyze = async () => {
    if (!selectedPetId || !symptoms) return;
    setIsAnalyzing(true);
    const pet = pets.find(p => p.id === selectedPetId);
    if (pet) {
      const summary = await getDiagnosticSummary(symptoms, pet.species, pet.breed);
      setAiAnalysis(summary || "No insights found.");
    }
    setIsAnalyzing(false);
  };

  const handleSave = () => {
    if (!selectedPetId || !symptoms) return;
    onSaveRecord({
      id: 'mr' + Date.now(),
      petId: selectedPetId,
      date: new Date().toISOString().split('T')[0],
      diagnosis: aiAnalysis.slice(0, 50) || 'Pending Assessment',
      symptoms,
      treatment: 'TBD',
      prescriptions: [],
      vitalSigns: { temp: 38.5, heartRate: 80, respiration: 20 }
    });
    setSymptoms('');
    setAiAnalysis('');
    alert("Record Saved Successfully!");
  };

  if (showHistory) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
           <h1 className="text-2xl font-bold">Record Archive</h1>
           <button onClick={() => setShowHistory(false)} className="px-4 py-2 bg-slate-200 rounded-lg">Back</button>
        </div>
        <div className="grid gap-4">
           {medicalRecords.map(r => (
             <div key={r.id} className="bg-white p-4 border rounded-xl">
               <div className="flex justify-between font-bold mb-2">
                 <span>Pet ID: {r.petId}</span>
                 <span>{r.date}</span>
               </div>
               <p className="text-sm text-slate-600">{r.symptoms}</p>
             </div>
           ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clinical Consultation</h1>
          <p className="text-slate-500">Document examination notes and get AI-assisted insights</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowHistory(true)} className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-2 text-sm text-slate-600">
            <History size={18} />
            View History ({medicalRecords.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Stethoscope className="text-emerald-600" size={20} />
            Patient Examination
          </h3>
          
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Select Patient</label>
            <select 
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50"
              value={selectedPetId}
              onChange={(e) => setSelectedPetId(e.target.value)}
            >
              <option value="">Choose a registered pet...</option>
              {pets.map(pet => (
                <option key={pet.id} value={pet.id}>{pet.name} ({pet.breed})</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Presenting Symptoms & Notes</label>
            <textarea 
              rows={6}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none bg-slate-50"
              placeholder="Enter symptoms..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button 
              onClick={handleAnalyze}
              disabled={!symptoms || !selectedPetId || isAnalyzing}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2 text-sm font-medium"
            >
              {isAnalyzing ? "Analyzing..." : "AI Triage"}
            </button>
            <button onClick={handleSave} className="bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
              <Send size={18} />
              Save Record
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[400px]">
           <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <BrainCircuit className="text-purple-600" size={20} />
              AI Assistant Insights
           </h3>
           <div className="whitespace-pre-wrap text-slate-700 text-sm leading-relaxed">
             {aiAnalysis || "Enter symptoms to start AI analysis."}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Medical;
