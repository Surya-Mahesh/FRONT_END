
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { User, MedicalRecord } from '../types';
import { Icons } from '../constants';

const DoctorsAdmin: React.FC = () => {
  const [doctors, setDoctors] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingDoctor, setEditingDoctor] = useState<User | null>(null);
  const [viewingActivity, setViewingActivity] = useState<{doctor: User, records: MedicalRecord[]} | null>(null);

  const fetchDoctors = async () => {
    try {
      const data = await api.getDoctors();
      setDoctors(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleEdit = (doc: User) => {
    setEditingDoctor(doc);
  };

  const handleViewActivity = async (doc: User) => {
    try {
      const records = await api.getRecordsByDoctorId(doc.id);
      setViewingActivity({ doctor: doc, records });
    } catch (err) {
      alert("Could not load activity.");
    }
  };

  const handleUpdateDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoctor) return;
    try {
      await api.updateDoctor(editingDoctor.id, editingDoctor);
      setEditingDoctor(null);
      fetchDoctors();
    } catch (err) {
      alert("Failed to update.");
    }
  };

  if (loading) return <div className="p-20 text-center text-slate-500 animate-pulse">Loading medical staff...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Hospital Medical Staff</h2>
          <p className="text-slate-500 text-sm">Reviewing status and performance of registered clinical professionals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map(doc => (
          <div key={doc.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-100 transition-all group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-50 to-sky-100 rounded-2xl flex items-center justify-center text-sky-600 text-2xl font-black group-hover:scale-110 transition-transform">
                {doc.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <h3 className="font-black text-slate-900 truncate">{doc.name}</h3>
                <p className="text-xs text-sky-600 font-black uppercase tracking-widest">{doc.specialization}</p>
              </div>
            </div>
            
            <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-tighter">Staff Identifier</span>
                <span className="font-mono text-slate-900 font-black">{doc.id}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-tighter">Status</span>
                <span className={`px-2 py-0.5 rounded-full font-black ${doc.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {doc.status || 'Active'}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-tighter">Email</span>
                <span className="text-slate-900 font-medium truncate max-w-[120px]">{doc.email}</span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => handleEdit(doc)}
                className="flex-1 flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl text-xs font-black hover:bg-slate-800 transition-all"
              >
                <Icons.Edit /> Edit
              </button>
              <button 
                onClick={() => handleViewActivity(doc)}
                className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-600 py-3 rounded-xl text-xs font-black hover:bg-slate-50 transition-all"
              >
                <Icons.Activity /> Activity
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingDoctor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-8 animate-in zoom-in fade-in duration-200">
            <h3 className="text-xl font-black text-slate-900 mb-6">Update Staff Profile</h3>
            <form onSubmit={handleUpdateDoctor} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Full Name</label>
                <input 
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-black font-medium"
                  value={editingDoctor.name}
                  onChange={e => setEditingDoctor({...editingDoctor, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Specialization</label>
                <input 
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-black font-medium"
                  value={editingDoctor.specialization}
                  onChange={e => setEditingDoctor({...editingDoctor, specialization: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Status</label>
                <select 
                  className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-black font-medium"
                  value={editingDoctor.status}
                  onChange={e => setEditingDoctor({...editingDoctor, status: e.target.value as any})}
                >
                  <option>Active</option>
                  <option>On Leave</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-sky-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-sky-100">Save Updates</button>
                <button type="button" onClick={() => setEditingDoctor(null)} className="flex-1 bg-slate-100 text-slate-600 font-black py-4 rounded-2xl">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Activity Modal */}
      {viewingActivity && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                  {viewingActivity.doctor.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">{viewingActivity.doctor.name} Activity</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Total Clinical Entries: {viewingActivity.records.length}</p>
                </div>
              </div>
              <button onClick={() => setViewingActivity(null)} className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-slate-900">
                Close
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-4">
              {viewingActivity.records.map(rec => (
                <div key={rec.id} className="p-5 border border-slate-100 rounded-3xl hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between mb-3">
                    <span className="px-2.5 py-1 bg-sky-100 text-sky-700 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                      {rec.type}
                    </span>
                    <span className="text-[10px] font-black text-slate-300 uppercase">{rec.visitDate}</span>
                  </div>
                  <p className="text-sm font-black text-slate-900 mb-1">{rec.diagnosis}</p>
                  <p className="text-xs text-slate-500 font-medium">Record ID: {rec.id} • Patient: {rec.patientId}</p>
                </div>
              ))}
              {viewingActivity.records.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-slate-400 font-black uppercase tracking-[0.2em]">No medical entries recorded by this staff member</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorsAdmin;
