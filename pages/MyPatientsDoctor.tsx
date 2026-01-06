
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Patient } from '../types';
import { Icons } from '../constants';

interface MyPatientsDoctorProps {
  onPatientSelect: (id: string) => void;
}

const MyPatientsDoctor: React.FC<MyPatientsDoctorProps> = ({ onPatientSelect }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pts = await api.getPatients();
        setPatients(pts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading patients...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-900">My Patients</h2>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Icons.Search />
          </span>
          <input 
            type="text" 
            placeholder="Search patients..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-full text-sm w-full md:w-80 bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map(p => (
          <div 
            key={p.id} 
            onClick={() => onPatientSelect(p.id)}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-sky-500 hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-lg">
                {p.name.charAt(0)}
              </div>
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest">{p.id}</span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg group-hover:text-sky-700">{p.name}</h3>
            <div className="flex gap-4 mt-4 text-sm text-slate-500">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-300 tracking-tighter">Age</span>
                <span className="font-semibold">{p.age}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-300 tracking-tighter">Gender</span>
                <span className="font-semibold">{p.gender}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-300 tracking-tighter">Blood</span>
                <span className="font-bold text-red-500">{p.bloodGroup}</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
              <span className="text-xs text-slate-400">Last visit: Recent</span>
              <button className="text-sky-600 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Open Portfolio <Icons.ChevronRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPatientsDoctor;
