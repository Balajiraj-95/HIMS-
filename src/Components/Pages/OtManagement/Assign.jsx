import React, { useState } from 'react';

export default function Assign() {
  const [activeTab, setActiveTab] = useState('Surgeon');

  const availableMembers = [
    { name: 'Dr. Sharma', role: 'MS, General Surgery', exp: '12 yrs', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700' },
    { name: 'Dr. Kumar', role: 'MS, General Surgery', exp: '10 yrs', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700' },
    { name: 'Dr. Rao', role: 'MS, Surgical Gastro', exp: '9 yrs', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700' },
    { name: 'Dr. Patel', role: 'MS, General Surgery', exp: '8 yrs', status: 'In Surgery', statusColor: 'bg-orange-50 text-orange-600' },
    { name: 'Dr. Mehta', role: 'MS, General Surgery', exp: '7 yrs', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700' },
  ];

  const selectedTeam = [
    { title: 'Surgeon', name: 'Dr. Sharma', degree: 'MS, General Surgery', color: 'bg-teal-50 text-teal-700', icon: '🩺' },
    { title: 'Anesthetist', name: 'Dr. Monica', degree: 'MD, Anesthesiology', color: 'bg-purple-50 text-purple-700', icon: '🧪' },
    { title: 'Assistant Surgeon', name: 'Dr. Rahul', degree: 'MS, General Surgery', color: 'bg-blue-50 text-blue-700', icon: '🩻' },
    { title: 'OT Nurse', name: 'Nurse Priya', degree: 'B.Sc Nursing', color: 'bg-emerald-50 text-emerald-700', icon: '👩‍⚕️' },
    { title: 'Scrub Nurse', name: 'Nurse Kavya', degree: 'B.Sc Nursing', color: 'bg-orange-50 text-orange-600', icon: '🧑‍⚕️' },
    { title: 'OT Technician', name: 'Rajesh Kumar', degree: 'OT Technician', color: 'bg-indigo-50 text-indigo-700', icon: '⚙️' },
  ];

  return (
    <div className=" bg-white min-h-screen text-slate-700 font-sans antialiased">
      
      {/* ========================================================================= */}
      {/* HEADER SECTION */}
      {/* ========================================================================= */}
      <div className="flex items-start gap-2.5 mb-4">
        <div className="text-emerald-800 mt-1">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-base font-bold text-emerald-800">Assign Surgical Team</h2>
          <p className="text-xs text-slate-500 mt-0.5">Select and assign the surgical team members for this procedure.</p>
        </div>
      </div>

      {/* METADATA INFO BANNER */}
      <div className="bg-emerald-50/50 border border-emerald-100/60 rounded-lg px-4 py-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-700 font-medium mb-6">
        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-emerald-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" /></svg>
          <span><strong>OT Room:</strong> OT-2</span>
        </div>
        <span className="text-slate-300 hidden md:inline">|</span>
        <span><strong>Date:</strong> 24 May 2026</span>
        <span className="text-slate-300 hidden md:inline">|</span>
        <span><strong>Time:</strong> 09:00 AM - 11:00 AM</span>
        <span className="text-slate-300 hidden md:inline">|</span>
        <span><strong>Surgery:</strong> Appendectomy</span>
      </div>

      {/* ========================================================================= */}
      {/* MAIN TWO-COLUMN WORKSPACE */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* ------------------------------------------------------------------------- */}
        {/* LEFT PANEL: AVAILABLE TEAM MEMBERS */}
        {/* ------------------------------------------------------------------------- */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-4">Available Team Members</h3>
          
          {/* Search and Dropdown Filter Row */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="col-span-2 relative">
              <input 
                type="text" 
                placeholder="Search by name or role..." 
                className="w-full text-xs text-slate-800 border border-slate-200 rounded-md pl-8 pr-3 py-2.5 focus:outline-none focus:border-emerald-600 placeholder-slate-400"
              />
              <div className="absolute inset-y-0 left-2.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
            <div className="relative">
              <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600 font-medium">
                <option>All Roles</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Filter Segmented Pill Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { id: 'Surgeon', label: 'Surgeon (5)' },
              { id: 'Anesthetist', label: 'Anesthetist (4)' },
              { id: 'Nurses', label: 'Nurses (8)' },
              { id: 'Technicians', label: 'OT Technicians (6)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs px-3 py-1.5 rounded-md font-medium border transition-colors ${
                  activeTab === tab.id
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800 font-semibold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Available Members List Stack */}
          <div className="space-y-2">
            {availableMembers.map((member, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white shadow-sm hover:border-slate-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-slate-800">{member.name}</h4>
                      <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${member.statusColor}`}>
                        • {member.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {member.role} <span className="text-slate-300 mx-1">•</span> Exp: {member.exp}
                    </p>
                  </div>
                </div>
                <button className="text-xs font-semibold text-teal-800 border border-slate-200 rounded-md px-4 py-1.5 bg-white hover:bg-slate-50 hover:border-slate-300 transition-colors">
                  Assign
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Left Hint Text */}
          <div className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-500">
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Only available team members are shown.</span>
          </div>
        </div>

        {/* ------------------------------------------------------------------------- */}
        {/* RIGHT PANEL: SELECTED TEAM */}
        {/* ------------------------------------------------------------------------- */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-slate-900">Selected Team</h3>
            <button className="text-xs font-medium text-slate-400 hover:text-red-500 transition-colors bg-slate-50 px-2.5 py-1 rounded">
              Clear All
            </button>
          </div>

          {/* Selected Team List Grid/Stack */}
          <div className="space-y-2">
            {selectedTeam.map((member, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg bg-white shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg ${member.color} flex items-center justify-center text-base`}>
                    {member.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                      {member.title}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 mt-0.5">{member.name}</h4>
                    <p className="text-[11px] text-slate-400">{member.degree}</p>
                  </div>
                </div>
                <button className="w-6 h-6 rounded bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-600 transition-colors group">
                  <svg className="w-3.5 h-3.5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Warning Guide Footer Banner */}
          <div className="mt-5 bg-blue-50/70 border border-blue-100/60 rounded-lg px-4 py-2.5 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-600 shrink-0">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
            </svg>
            <p className="text-[11px] text-blue-700 font-medium">
              Make sure to assign all required roles before proceeding.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}