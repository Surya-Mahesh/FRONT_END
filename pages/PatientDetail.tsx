
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Patient, MedicalRecord, User, MedicalRecordType } from '../types';
import { Icons } from '../constants';

interface PatientDetailProps {
  patientId: string;
  onBack: () => void;
  currentUser: User;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patientId, onBack, currentUser }) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State
  const [newType, setNewType] = useState<MedicalRecordType>(MedicalRecordType.VISIT);
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newPrescription, setNewPrescription] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [reportFile, setReportFile] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [p, r] = await Promise.all([
          api.getPatientById(patientId),
          api.getRecordsByPatientId(patientId)
        ]);
        if (p) setPatient(p);
        setRecords(r);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [patientId]);

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiagnosis || !newPrescription) return;

    const newRec = await api.createRecord({
      patientId,
      doctorId: currentUser.id,
      doctorName: currentUser.name,
      type: newType,
      diagnosis: newDiagnosis,
      prescription: newPrescription,
      notes: newNotes,
      visitDate: new Date().toISOString().split('T')[0],
      reportFile: reportFile || undefined
    });

    setRecords([newRec, ...records]);
    setShowAddForm(false);
    setNewDiagnosis('');
    setNewPrescription('');
    setNewNotes('');
    setNewType(MedicalRecordType.VISIT);
    setReportFile(null);
  };

  const getTypeIcon = (type: MedicalRecordType) => {
    switch (type) {
      case MedicalRecordType.BLOOD_TEST: return <Icons.Blood />;
      case MedicalRecordType.MRI:
      case MedicalRecordType.CT_SCAN:
      case MedicalRecordType.XRAY: return <Icons.Scan />;
      default: return <Icons.FileText />;
    }
  };

  const getTypeColor = (type: MedicalRecordType) => {
    switch (type) {
      case MedicalRecordType.BLOOD_TEST: return 'bg-red-50 text-red-600 border-red-100';
      case MedicalRecordType.MRI: return 'bg-purple-50 text-purple-600 border-purple-100';
      case MedicalRecordType.CT_SCAN: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case MedicalRecordType.XRAY: return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-sky-50 text-sky-600 border-sky-100';
    }
  };

  if (loading) return <div className="p-20 text-center text-slate-500">Loading comprehensive medical profile...</div>;
  if (!patient) return <div>Patient not found in MedFolio database.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-3 bg-white hover:bg-slate-50 rounded-2xl transition-all border border-slate-100 shadow-sm active:scale-95">
          <svg className="w-5 h-5 rotate-180 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">{patient.name}</h2>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest">Medical Portfolio ID: {patient.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-sky-700 rounded-3xl flex items-center justify-center text-white text-3xl font-black mb-6 shadow-xl shadow-sky-100">
              {patient.name.charAt(0)}
            </div>
            <h3 className="font-black text-slate-900 mb-8 uppercase text-[10px] tracking-[0.2em] border-b border-slate-50 pb-2">Clinical Attributes</h3>
            <div className="space-y-4">
              <ProfileItem label="Age Profile" value={`${patient.age} Years`} />
              <ProfileItem label="Biological Sex" value={patient.gender} />
              <ProfileItem label="Blood Type" value={patient.bloodGroup} highlight />
              <ProfileItem label="Secure Contact" value={patient.contact} />
              <ProfileItem label="Registered" value={patient.createdAt} />
            </div>
          </div>
          
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl">
            <h4 className="text-xs font-black uppercase tracking-widest mb-4 opacity-50">Patient Summary</h4>
            <p className="text-sm font-medium leading-relaxed">
              This digital medical portfolio contains a comprehensive history of consultations, diagnostic scans (MRI/CT), and laboratory results.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <Icons.Activity />
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Diagnostic Timeline</h3>
            </div>
            <button 
              onClick={() => setShowAddForm(true)}
              className="bg-sky-600 text-white px-6 py-3 rounded-2xl text-xs font-black hover:bg-sky-700 flex items-center gap-2 shadow-xl shadow-sky-100 transition-all hover:-translate-y-0.5"
            >
              <Icons.Plus /> Register New Encounter
            </button>
          </div>

          {showAddForm && (
            <div className="bg-white border-2 border-dashed border-sky-200 p-8 rounded-[2.5rem] animate-in fade-in slide-in-from-top-4 duration-300">
              <h4 className="font-black text-slate-900 mb-8 text-xl">New Medical Record Entry</h4>
              <form onSubmit={handleAddRecord} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="col-span-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Record Classification</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.values(MedicalRecordType).map(t => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setNewType(t)}
                          className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all border ${newType === t ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-100' : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-sky-200'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Primary Diagnosis</label>
                    <input 
                      required 
                      value={newDiagnosis} 
                      onChange={e => setNewDiagnosis(e.target.value)} 
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm text-black font-black outline-none focus:ring-4 focus:ring-sky-100 transition-all" 
                      placeholder="e.g. Acute Migraine Cluster" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Clinical Prescription</label>
                    <input 
                      required 
                      value={newPrescription} 
                      onChange={e => setNewPrescription(e.target.value)} 
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm text-black font-black outline-none focus:ring-4 focus:ring-sky-100 transition-all" 
                      placeholder="Medication dosage and frequency" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Detailed Observation & Notes</label>
                  <textarea 
                    value={newNotes} 
                    onChange={e => setNewNotes(e.target.value)} 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm text-black font-black outline-none focus:ring-4 focus:ring-sky-100 transition-all min-h-[120px]" 
                    placeholder="Document specific symptoms, scan findings, or patient history..." 
                  />
                </div>
                <div className="flex gap-4 items-center">
                  <div className="flex-1">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Supporting Laboratory Asset (Optional)</label>
                    <input 
                      type="file" 
                      onChange={e => setReportFile(e.target.files?.[0]?.name || null)} 
                      className="text-xs text-slate-500 file:mr-4 file:py-3 file:px-6 file:rounded-2xl file:border-0 file:text-[10px] file:font-black file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100 transition-all cursor-pointer w-full bg-slate-50 p-2 rounded-2xl" 
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="submit" className="flex-1 bg-sky-600 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-sky-700 shadow-xl shadow-sky-100 transition-all">Submit Medical Record</button>
                  <button type="button" onClick={() => setShowAddForm(false)} className="px-8 py-4 text-slate-400 text-sm font-black hover:bg-slate-50 rounded-2xl transition-all">Discard</button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-8 relative">
            <div className="absolute left-[26px] top-10 bottom-10 w-1 bg-gradient-to-b from-sky-100 via-slate-100 to-sky-50"></div>
            {records.map(record => (
              <div key={record.id} className="relative pl-14 animate-in slide-in-from-left-4 duration-500">
                <div className="absolute left-4 top-8 w-6 h-6 rounded-full bg-white border-4 border-sky-500 z-10 shadow-lg flex items-center justify-center">
                   <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-pulse"></div>
                </div>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-sky-200 transition-all duration-300 relative overflow-hidden group">
                  <div className={`absolute top-0 right-0 px-6 py-2 text-[10px] font-black uppercase tracking-widest border-l border-b rounded-bl-3xl ${getTypeColor(record.type)}`}>
                    {record.type}
                  </div>
                  
                  <div className="flex justify-between items-start mb-6 pt-2">
                    <div>
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{record.visitDate}</span>
                      <h4 className="text-2xl font-black text-slate-900 mt-2 leading-tight group-hover:text-sky-700 transition-colors">{record.diagnosis}</h4>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100/50">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Icons.Blood />
                        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Directive</h5>
                      </div>
                      <div className="text-sm font-black text-black leading-relaxed">
                        {record.prescription}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                         <Icons.Activity />
                         <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Clinical Analysis</h5>
                      </div>
                      <p className="text-sm text-slate-800 font-medium leading-relaxed italic border-l-2 border-slate-200 pl-4">
                        "{record.notes}"
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-sky-600 font-black">
                         {record.doctorName.split(' ').pop()?.charAt(0)}
                       </div>
                       <div className="text-xs">
                         <p className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Consultant</p>
                         <p className="text-slate-900 font-black">{record.doctorName}</p>
                       </div>
                    </div>
                    
                    {record.reportFile && (
                      <button className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100 transition-all shadow-sm">
                        <Icons.FileText /> Access Lab Asset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {records.length === 0 && (
              <div className="p-20 text-center text-slate-300 bg-white rounded-[3rem] border border-dashed border-slate-200">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icons.Activity />
                </div>
                <p className="font-black uppercase tracking-[0.2em] text-xs">No entries in medical timeline</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileItem: React.FC<{ label: string; value: string | number; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="flex justify-between items-center py-4 border-b border-slate-50 last:border-0">
    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{label}</span>
    <span className={`text-sm font-black ${highlight ? 'text-red-500 bg-red-50 px-3 py-1 rounded-xl' : 'text-slate-900'}`}>{value}</span>
  </div>
);

export default PatientDetail;
