
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MedicalRecord, Patient } from '../types';
import { Icons } from '../constants';

interface AllRecordsAdminProps {
  onSelectPatient: (id: string) => void;
}

const AllRecordsAdmin: React.FC<AllRecordsAdminProps> = ({ onSelectPatient }) => {
  const [records, setRecords] = useState<(MedicalRecord & { patientName: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [previewFile, setPreviewFile] = useState<{ name: string; recordId: string } | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({
    key: 'visitDate',
    direction: 'desc'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRecords, allPatients] = await Promise.all([
          api.getAllRecords(),
          api.getPatients()
        ]);

        const patientMap = allPatients.reduce((acc, p) => {
          acc[p.id] = p.name;
          return acc;
        }, {} as Record<string, string>);

        const combined = allRecords.map(r => ({
          ...r,
          patientName: patientMap[r.patientId] || 'Unknown Patient'
        }));

        setRecords(combined);
      } catch (err) {
        console.error('Failed to fetch records:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const filteredAndSortedRecords = records
    .filter(r => 
      r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.patientId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sortConfig.key as keyof typeof a] || '';
      const valB = b[sortConfig.key as keyof typeof b] || '';
      
      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

  if (loading) return <div className="p-10 text-center">Loading all hospital records...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Comprehensive Medical History</h2>
          <p className="text-slate-500 text-sm mt-1">Viewing all patient visits across the facility</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Icons.Search />
            </span>
            <input 
              type="text"
              placeholder="Search Records..."
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full md:w-80 bg-white shadow-sm focus:ring-2 focus:ring-sky-500 outline-none transition-all text-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-bold">
                <th className="px-6 py-4 cursor-pointer hover:text-sky-600 transition-colors" onClick={() => handleSort('visitDate')}>
                  <div className="flex items-center gap-1">Visit Date {sortConfig.key === 'visitDate' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</div>
                </th>
                <th className="px-6 py-4 cursor-pointer hover:text-sky-600 transition-colors" onClick={() => handleSort('patientName')}>
                  <div className="flex items-center gap-1">Patient {sortConfig.key === 'patientName' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</div>
                </th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Diagnosis</th>
                <th className="px-6 py-4">Reports</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAndSortedRecords.map(record => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors text-sm group">
                  <td className="px-6 py-4 text-slate-500 font-mono text-xs">{record.visitDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{record.patientName}</span>
                      <span className="text-[10px] text-slate-400 font-mono uppercase">{record.patientId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="text-slate-700 font-medium">{record.doctorName}</span></td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold uppercase">{record.diagnosis}</span>
                  </td>
                  <td className="px-6 py-4">
                    {record.reportFile ? (
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setPreviewFile({ name: record.reportFile!, recordId: record.id })}
                          className="flex items-center gap-1 text-emerald-600 text-xs font-bold hover:underline cursor-pointer"
                        >
                          <Icons.FileText /> View
                        </button>
                        <button 
                          onClick={() => alert(`Downloading ${record.reportFile}...`)}
                          className="flex items-center gap-1 text-sky-600 text-xs font-bold hover:underline cursor-pointer"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                          Download
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-300 text-xs italic">No Files</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onSelectPatient(record.patientId)}
                      className="text-sky-600 hover:text-sky-800 text-xs font-bold transition-colors border border-sky-100 px-3 py-1.5 rounded-lg bg-sky-50"
                    >
                      Patient Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden animate-in zoom-in fade-in duration-200">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                  <Icons.FileText />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{previewFile.name}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Medical Lab Report • {previewFile.recordId}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => alert(`Simulating download of ${previewFile.name}...`)}
                  className="px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-lg hover:bg-sky-700 transition-colors"
                >
                  Download PDF
                </button>
                <button onClick={() => setPreviewFile(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
            
            <div className="bg-slate-200 p-8 flex justify-center overflow-y-auto max-h-[70vh]">
              <div className="w-full max-w-[800px] aspect-[1/1.4] bg-white shadow-xl p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 select-none pointer-events-none">
                  <h1 className="text-6xl font-black text-sky-900">CONFIDENTIAL</h1>
                </div>
                
                <div className="border-b-2 border-slate-900 pb-8 mb-8 flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">MEDFOLIO LABS</h1>
                    <p className="text-xs text-slate-500 font-bold uppercase">Clinical Diagnostic Services</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-bold">Report Date: 2024-03-15</p>
                    <p>Reference: #LAB-{previewFile.recordId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-12 mb-12">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100 pb-1">Patient Details</h4>
                    <div className="text-sm">
                      <p className="font-bold">Data Point A: <span className="text-slate-600 font-normal underline decoration-slate-200 uppercase">Within Normal Range</span></p>
                      <p className="font-bold">Data Point B: <span className="text-slate-600 font-normal underline decoration-slate-200 uppercase">Stable</span></p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100 pb-1">Medical Assessment</h4>
                    <p className="text-xs leading-relaxed text-slate-600 italic">
                      "Systemic analysis indicates consistent values with baseline medical portfolio. No immediate intervention required based on provided diagnostic file parameters."
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100 pb-1">Test Results Summary</h4>
                  <table className="w-full text-xs">
                    <thead className="text-slate-400">
                      <tr><th className="text-left pb-2">Test Name</th><th className="text-right pb-2">Result</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr><td className="py-2">Hemoglobin</td><td className="text-right py-2 font-bold">14.2 g/dL</td></tr>
                      <tr><td className="py-2">WBC Count</td><td className="text-right py-2 font-bold">7,500 /mcL</td></tr>
                      <tr><td className="py-2">Platelet Count</td><td className="text-right py-2 font-bold">250,000 /mcL</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-20 flex justify-between items-end border-t border-slate-100 pt-8">
                  <div className="text-[10px] text-slate-400">
                    <p>Verified Electronic Document</p>
                    <p>MedFolio Digital Certificate v2.1</p>
                  </div>
                  <div className="w-24 h-24 border border-slate-200 bg-slate-50 flex items-center justify-center text-[10px] text-slate-300 font-bold uppercase rotate-6">
                    Digital Seal
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllRecordsAdmin;
