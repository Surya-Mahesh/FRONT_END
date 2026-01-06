
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { User, Patient, UserRole } from '../types';
import { Icons } from '../constants';

const DashboardAdmin: React.FC = () => {
  const [doctors, setDoctors] = useState<User[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [newDoc, setNewDoc] = useState({ name: '', email: '', specialization: '' });

  const fetchData = async () => {
    try {
      const [docs, pts] = await Promise.all([api.getDoctors(), api.getPatients()]);
      setDoctors(docs);
      setPatients(pts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createDoctor(newDoc);
      setNewDoc({ name: '', email: '', specialization: '' });
      setIsModalOpen(false);
      fetchData(); // Refresh list
    } catch (err) {
      alert('Error adding doctor');
    }
  };

  if (loading) return <div className="flex justify-center p-20">Loading...</div>;

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Total Doctors" value={doctors.length} icon={<Icons.Stethoscope />} color="bg-blue-500" />
        <StatCard label="Total Patients" value={patients.length} icon={<Icons.Users />} color="bg-emerald-500" />
        <StatCard label="Active Cases" value={Math.floor(patients.length * 0.7)} icon={<Icons.FileText />} color="bg-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Doctors List */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-bold text-slate-800">Hospital Doctors</h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-sky-600 text-sm font-medium flex items-center gap-1 hover:bg-sky-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Icons.Plus /> Add Doctor
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {doctors.map(doc => (
              <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    {doc.name.split(' ').pop()?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.specialization}</p>
                  </div>
                </div>
                <div className="text-xs text-slate-400">{doc.email}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Patients List */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-bold text-slate-800">Recently Registered</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3 font-medium">Patient ID</th>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Blood Group</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patients.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 text-sm">
                    <td className="px-6 py-4 font-mono text-slate-500">{p.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{p.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded bg-red-50 text-red-600 text-xs font-bold">{p.bloodGroup}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Add Doctor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900">Register New Doctor</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                <input 
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  placeholder="e.g. Dr. Emily Watson"
                  value={newDoc.name}
                  onChange={e => setNewDoc({...newDoc, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                <input 
                  required
                  type="email"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  placeholder="doctor@medfolio.com"
                  value={newDoc.email}
                  onChange={e => setNewDoc({...newDoc, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Specialization</label>
                <input 
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  placeholder="e.g. Neurology"
                  value={newDoc.specialization}
                  onChange={e => setNewDoc({...newDoc, specialization: e.target.value})}
                />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 bg-sky-600 text-white py-2 rounded-lg font-bold text-sm hover:bg-sky-700">Save Doctor</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-100 text-slate-600 py-2 rounded-lg font-bold text-sm hover:bg-slate-200">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: number | string; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg ${color} text-white flex items-center justify-center`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

export default DashboardAdmin;
