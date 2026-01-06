
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Patient } from '../types';
import { Icons } from '../constants';

interface PatientsAdminProps {
  onSelectPatient: (id: string) => void;
}

const PatientsAdmin: React.FC<PatientsAdminProps> = ({ onSelectPatient }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await api.getPatients();
        setPatients(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const filtered = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading patients...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Hospital Registry</h2>
          <p className="text-slate-500 text-sm">Complete record of every registered patient</p>
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Icons.Search />
          </span>
          <input 
            type="text"
            placeholder="Search by name or ID..."
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full md:w-80 bg-white text-slate-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Patient Name</th>
              <th className="px-6 py-4 text-center">Age</th>
              <th className="px-6 py-4 text-center">Gender</th>
              <th className="px-6 py-4 text-center">Blood</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">{p.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">{p.id}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center text-sm font-medium text-slate-600">{p.age}</td>
                <td className="px-6 py-4 text-center text-sm font-medium text-slate-600">{p.gender}</td>
                <td className="px-6 py-4 text-center">
                  <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-bold">{p.bloodGroup}</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{p.contact}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => onSelectPatient(p.id)}
                    className="text-sky-600 hover:text-sky-800 text-xs font-bold uppercase tracking-tighter"
                  >
                    View Portfolio
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PatientsAdmin;
