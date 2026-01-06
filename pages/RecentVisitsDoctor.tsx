
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MedicalRecord, User } from '../types';
import { Icons } from '../constants';

interface RecentVisitsDoctorProps {
  currentUser: User;
  onPatientSelect: (id: string) => void;
}

const RecentVisitsDoctor: React.FC<RecentVisitsDoctorProps> = ({ currentUser, onPatientSelect }) => {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const allRecords = await api.getAllRecords();
        // Filter for this doctor only
        const myRecords = allRecords.filter(r => r.doctorId === currentUser.id);
        setRecords(myRecords.sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime()));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser.id]);

  if (loading) return <div className="p-20 text-center text-slate-500 animate-pulse">Loading visit history...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Consultation History</h2>
          <p className="text-slate-500 text-sm mt-1">Reviewing your recent clinical encounters</p>
        </div>
        <div className="bg-sky-50 px-4 py-2 rounded-xl border border-sky-100">
          <span className="text-[10px] font-black text-sky-700 uppercase tracking-widest">Total Consults: {records.length}</span>
        </div>
      </div>

      <div className="space-y-4">
        {records.map(record => (
          <div 
            key={record.id} 
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center gap-6 group hover:border-sky-300 hover:shadow-lg hover:shadow-sky-50 transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-sky-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="md:w-32 flex flex-col">
              <span className="text-xs font-black text-sky-600 bg-sky-50 px-2 py-1 rounded-lg text-center">{record.visitDate}</span>
              <span className="text-[10px] text-slate-400 font-mono mt-2 uppercase text-center tracking-tighter">REF: {record.id}</span>
            </div>
            
            <div className="flex-1">
              <h3 className="font-black text-slate-900 text-lg leading-tight mb-1 group-hover:text-sky-900">{record.diagnosis}</h3>
              <p className="text-sm text-slate-500 line-clamp-1 italic">"{record.notes}"</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex flex-col text-right">
                <span className="text-[10px] text-slate-300 font-black uppercase tracking-widest">Prescribed</span>
                <span className="text-sm font-bold text-emerald-600 truncate max-w-[180px]">{record.prescription}</span>
              </div>
              <button 
                onClick={() => onPatientSelect(record.patientId)}
                className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white group-hover:rotate-[-45deg] transition-all duration-300 shadow-sm"
                title="View Patient Portfolio"
              >
                <Icons.ChevronRight />
              </button>
            </div>
          </div>
        ))}

        {records.length === 0 && (
          <div className="bg-white p-20 text-center rounded-[2.5rem] border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <Icons.FileText />
            </div>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">No visit activity recorded yet</p>
            <button className="mt-4 text-sky-600 text-sm font-bold hover:underline">Start a new consultation</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentVisitsDoctor;
