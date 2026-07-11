import React from 'react';

export default function Review() {
  const teamMembers = [
    { role: 'Surgeon', name: 'Dr. Sharma', subtitle: 'MS, General Surgery', iconBg: 'bg-teal-50 text-teal-600' },
    { role: 'Anesthetist', name: 'Dr. Monica', subtitle: 'MD, Anesthesiology', iconBg: 'bg-purple-50 text-purple-600' },
    { role: 'Assistant Surgeon', name: 'Dr. Rahul', subtitle: 'MS, General Surgery', iconBg: 'bg-blue-50 text-blue-600' },
    { role: 'OT Nurse', name: 'Nurse Priya', subtitle: 'B.Sc Nursing', iconBg: 'bg-emerald-50 text-emerald-600' },
    { role: 'Scrub Nurse', name: 'Nurse Kavya', subtitle: 'B.Sc Nursing', iconBg: 'bg-orange-50 text-orange-500' },
    { role: 'OT Technician', name: 'Rajesh Kumar', subtitle: 'OT Technician', iconBg: 'bg-indigo-50 text-indigo-600' },
  ];

  const equipments = [
    { name: 'Patient Monitor', cat: 'Monitoring', icon: '🖥️' },
    { name: 'Electrosurgical Unit (ESU)', cat: 'Surgical Devices', icon: '🖋️' },
    { name: 'Anaesthesia Machine', cat: 'Anaesthesia', icon: '🖨️' },
    { name: 'Surgical Light', cat: 'OT Fixtures', icon: '💡' },
    { name: 'Suction Machine', cat: 'Support Equipment', icon: '🤖' },
  ];

  const resources = ['Blood Warmer', 'Instrument Trolley', 'Laparoscopy Tower', 'C-Arm Machine'];

  return (
    <div className=" bg-slate-50/50  text-slate-700 font-sans antialiased space-y-5">
      
      {/* ========================================================================= */}
      {/* HEADER ROW BAR */}
      {/* ========================================================================= */}
      <div className="flex justify-between items-start bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
        <div className="flex items-start gap-2.5">
          <div className="text-emerald-800 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 0A48.536 48.536 0 0112 3c1.28 0 2.533.043 3.778.128M3 10.5h18" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-bold text-emerald-800">Review & Confirm</h2>
            <p className="text-xs text-slate-500 mt-0.5">Please review all the details before confirming the OT booking.</p>
          </div>
        </div>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-50 transition-colors shadow-sm">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          Edit All
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TOP THREE CARDS ROW GRID */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Patient & Surgery Details */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <h3>Patient & Surgery Details</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Patient Name</span><span className="font-bold text-slate-800">Ramesh Kumar</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">UHID</span><span className="font-semibold text-slate-800">UHID2025001234</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Age / Gender</span><span className="font-semibold text-slate-800">45 Yrs / Male</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Surgery / Procedure</span><span className="font-semibold text-slate-800">Appendectomy</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Surgery Type</span><span className="font-semibold text-slate-800">Elective</span></div>
            <div className="grid grid-cols-2 items-center">
              <span className="text-slate-400 font-medium">Priority</span>
              <span><span className="bg-emerald-50 text-emerald-700 font-bold text-[10px] px-2 py-0.5 rounded">Normal</span></span>
            </div>
          </div>
        </div>

        {/* Card 2: OT Booking Details */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <h3>OT Booking Details</h3>
          </div>
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">OT Room</span><span className="font-semibold text-slate-800">OT-2 (Modular OT)</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Surgery Date</span><span className="font-semibold text-slate-800">24 May 2026</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Start Time</span><span className="font-semibold text-slate-800">09:00 AM</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">End Time</span><span className="font-semibold text-slate-800">11:00 AM</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Estimated Duration</span><span className="font-semibold text-slate-800">2 hrs</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Anesthesia Type</span><span className="font-semibold text-slate-800">General Anesthesia</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">ASA Grade</span><span className="font-semibold text-slate-800">ASA II</span></div>
            <div className="grid grid-cols-2"><span className="text-slate-400 font-medium">Patient Position</span><span className="font-semibold text-slate-800">Supine</span></div>
          </div>
        </div>

        {/* Card 3: Assigned Team Summary Stack */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-3.5">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zM4.5 10a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
            <h3>Assigned Team</h3>
          </div>
          <div className="space-y-2 max-h-[265px] overflow-y-auto pr-0.5">
            {teamMembers.map((tm, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-slate-50/20 border border-slate-100/40 p-1.5 rounded-lg">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${tm.iconBg}`}>
                  👤
                </div>
                <div className="text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 w-24 block shrink-0">{tm.role}</span>
                    <span className="font-bold text-slate-800">{tm.name}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 pl-26 mt-0.5">{tm.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* BOTTOM THREE CARDS ROW GRID */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 4: Selected Equipment List */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            <h3>Selected Equipment (5)</h3>
          </div>
          <div className="space-y-2.5">
            {equipments.map((eq, i) => (
              <div key={i} className="flex justify-between items-center text-xs border-b border-dashed border-slate-100 pb-1.5 last:border-none">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <span className="text-slate-400 text-sm">{eq.icon}</span>
                  <span>{eq.name}</span>
                </div>
                <span className="text-slate-400 font-medium text-[11px]">{eq.cat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 5: Additional Resources Verification */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-3.5">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <h3>Additional Resources</h3>
          </div>
          <div className="space-y-3">
            {resources.map((res, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <svg className="w-4 h-4 text-emerald-600 bg-emerald-50 rounded-full p-0.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{res}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 6: Live Final Booking Summary Pricing Recap */}
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm space-y-4">
          <div className="text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <h3>Booking Summary</h3>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between"><span className="text-slate-400 font-medium">OT Room</span><span className="font-bold text-slate-800">OT-2</span></div>
            <div className="flex justify-between"><span className="text-slate-400 font-medium">Date & Time</span><span className="font-bold text-slate-800">24 May 2026, 09:00 AM - 11:00 AM</span></div>
            <div className="flex justify-between"><span className="text-slate-400 font-medium">Surgery</span><span className="font-bold text-slate-800">Appendectomy</span></div>
            <div className="flex justify-between"><span className="text-slate-400 font-medium">Surgeon</span><span className="font-bold text-slate-800">Dr. Sharma</span></div>
            <div className="flex justify-between"><span className="text-slate-400 font-medium">Duration</span><span className="font-bold text-slate-800">2 hrs</span></div>
            <div className="flex justify-between border-b border-slate-100 pb-2"><span className="text-slate-400 font-medium">Total Equipment</span><span className="font-bold text-slate-800">5 Items</span></div>
            
            {/* Embedded Mini Alert Badge Box */}
            <div className="bg-blue-50/80 border border-blue-100/60 rounded-lg p-2 flex items-start gap-2 text-[11px] text-blue-700 font-medium mt-2 leading-tight">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              <span>This time slot will be reserved for this booking after confirmation.</span>
            </div>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* FULL-WIDTH IMPORTANT NOTES PANEL BLOCK */}
      {/* ========================================================================= */}
      <div className="bg-emerald-50/20 border border-emerald-100/50 p-4 rounded-xl space-y-2">
        <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs">
          <svg className="w-4 h-4 text-emerald-700" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          <h4>Important Notes</h4>
        </div>
        <div className="space-y-1.5 pl-5.5 text-xs text-slate-600 font-medium">
          <div className="flex items-start gap-2">
            <svg className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            <span>Please ensure all details are correct before confirming.</span>
          </div>
          <div className="flex items-start gap-2">
            <svg className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            <span>OT will be blocked for the selected time slot after confirmation.</span>
          </div>
        </div>
      </div>

    </div>
  );
}