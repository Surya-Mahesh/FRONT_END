
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Patient, MedicalRecord } from '../types';
import { Icons } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardDoctorProps {
  onPatientSelect: (id: string) => void;
}

const DashboardDoctor: React.FC<DashboardDoctorProps> = ({ onPatientSelect }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [analyticsData, setAnalyticsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Patient Form
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: 0,
    gender: 'Male',
    bloodGroup: 'O+',
    contact: ''
  });

  const fetchData = async () => {
    try {
      const [pts, records] = await Promise.all([api.getPatients(), api.getAllRecords()]);
      setPatients(pts);

      const diagnosisMap: Record<string, number> = {};
      records.forEach(r => {
        diagnosisMap[r.diagnosis] = (diagnosisMap[r.diagnosis] || 0) + 1;
      });

      const chartData = Object.entries(diagnosisMap)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
      
      setAnalyticsData(chartData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegisterPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createPatient(newPatient);
      setNewPatient({ name: '', age: 0, gender: 'Male', bloodGroup: 'O+', contact: '' });
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      alert('Error registering patient');
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="text-lg font-bold text-slate-800">Assigned Patients</h2>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Icons.Search />
              </span>
              <input 
                type="text" 
                placeholder="Search by name or ID" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full md:w-64 text-black"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPatients.map(p => (
              <div 
                key={p.id} 
                onClick={() => onPatientSelect(p.id)}
                className="p-4 border border-slate-100 rounded-xl hover:border-sky-200 hover:bg-sky-50 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-sky-700">{p.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">ID: {p.id}</p>
                    <div className="flex gap-2 mt-3">
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">{p.age} years</span>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">{p.gender}</span>
                    </div>
                  </div>
                  <div className="text-slate-300 group-hover:text-sky-400">
                    <Icons.ChevronRight />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Common Diagnoses (Stats)</h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                  {analyticsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#0ea5e9' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Quick Actions</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full mb-3 flex items-center justify-center gap-2 bg-sky-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-sky-700 transition-colors"
          >
            <Icons.Plus /> Register New Patient
          </button>
        </div>

        <div className="bg-sky-600 p-6 rounded-xl text-white shadow-lg shadow-sky-200">
          <h3 className="font-bold mb-2">Doctor Pro Tip</h3>
          <p className="text-sm text-sky-100 leading-relaxed">
            Review the patient's visual visit timeline to identify recurring patterns in symptoms or chronic conditions before prescribing new medication.
          </p>
        </div>
      </div>

      {/* Register Patient Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Register New Patient</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleRegisterPatient} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-black" placeholder="John Doe" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Age</label>
                  <input type="number" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-black" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: parseInt(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Gender</label>
                  <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-black" value={newPatient.gender} onChange={e => setNewPatient({...newPatient, gender: e.target.value})}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Blood Group</label>
                  <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-black" value={newPatient.bloodGroup} onChange={e => setNewPatient({...newPatient, bloodGroup: e.target.value})}>
                    <option>O+</option><option>O-</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact No.</label>
                  <input required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-black" placeholder="555-0000" value={newPatient.contact} onChange={e => setNewPatient({...newPatient, contact: e.target.value})} />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-sky-600 text-white py-2 rounded-lg font-bold text-sm hover:bg-sky-700">Complete Registration</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-lg font-bold text-sm hover:bg-slate-200">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardDoctor;
