import React, { useState } from 'react';

export default function BookingDetails() {
  const [surgeryType, setSurgeryType] = useState('Elective');
  const [priority, setPriority] = useState('Normal');

  return (
    <div className=" text-slate-700 font-sans antialiased">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-start">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: MAIN FORM MODULES */}
        {/* ========================================================================= */}
        <div className="lg:col-span-3 bg-white border border-slate-100 rounded-xl p-6 shadow-sm space-y-6">
          
          {/* Section 1: Patient & Surgery Details */}
          <section>
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-base mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
              <h2>Patient & Surgery Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              {/* Patient Name Search */}
              <div className="md:col-span-6">
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Patient Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search patient by name / UHID / Mobile" 
                    className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md pl-3 pr-9 py-2.5 focus:outline-none focus:border-emerald-600 bg-slate-50/30"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
                </div>
              </div>

              {/* UHID Display Only */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">UHID</label>
                <input 
                  type="text" 
                  value="UHID2025001234" 
                  readOnly
                  className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none"
                />
              </div>

              {/* Age / Gender Display Only */}
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">Age / Gender</label>
                <input 
                  type="text" 
                  value="45 Yrs / Male" 
                  readOnly
                  className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none"
                />
              </div>

              {/* Surgery / Procedure Selection */}
              <div className="md:col-span-4 mt-2">
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Surgery / Procedure <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>Select surgery / procedure</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Surgery Type Radio Selection */}
              <div className="md:col-span-4 mt-2">
                <label className="block text-xs font-semibold text-slate-800 mb-2.5">Surgery Type</label>
                <div className="flex items-center gap-4 py-1">
                  {['Elective', 'Emergency'].map((type) => (
                    <label key={type} className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                      <input 
                        type="radio" 
                        name="surgeryType" 
                        checked={surgeryType === type} 
                        onChange={() => setSurgeryType(type)} 
                        className="sr-only peer"
                      />
                      <div className="w-4 h-4 mr-1.5 rounded-full border border-slate-300 flex items-center justify-center peer-checked:border-emerald-600 bg-white">
                        <div className={`w-2 h-2 rounded-full bg-emerald-600 transition-transform ${surgeryType === type ? 'scale-100' : 'scale-0'}`}></div>
                      </div>
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              {/* Priority Radio Selection */}
              <div className="md:col-span-4 mt-2">
                <label className="block text-xs font-semibold text-slate-800 mb-2.5">Priority</label>
                <div className="flex items-center gap-4 py-1">
                  {['Normal', 'Urgent', 'Emergency'].map((prio) => (
                    <label key={prio} className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                      <input 
                        type="radio" 
                        name="priority" 
                        checked={priority === prio} 
                        onChange={() => setPriority(prio)} 
                        className="sr-only peer"
                      />
                      <div className="w-4 h-4 mr-1.5 rounded-full border border-slate-300 flex items-center justify-center peer-checked:border-emerald-600 bg-white">
                        <div className={`w-2 h-2 rounded-full bg-emerald-600 transition-transform ${priority === prio ? 'scale-100' : 'scale-0'}`}></div>
                      </div>
                      {prio}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <hr className="border-slate-100" />

          {/* Section 2: OT Booking Details */}
          <section>
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-base mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <h2>OT Booking Details</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* OT Room Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  OT Room <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>Select OT room</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Surgery Date input */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Surgery Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    value="24 May 2026" 
                    readOnly
                    className="w-full text-xs text-slate-800 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                </div>
              </div>

              {/* Start Time Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Start Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    value="09:00 AM" 
                    readOnly
                    className="w-full text-xs text-slate-800 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
              </div>

              {/* End Time Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  End Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    value="11:00 AM" 
                    readOnly
                    className="w-full text-xs text-slate-800 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
              </div>

              {/* Estimated Duration Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">Estimated Duration</label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>2 hrs</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Anesthesia Type Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Anesthesia Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>General Anesthesia</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* ASA Grade Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">ASA Grade</label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>ASA II</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Patient Position Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">Patient Position</label>
                <div className="relative">
                  <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                    <option>Supine</option>
                  </select>
                  <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Textarea Inputs Layout Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">Pre-Operative Diagnosis</label>
                <textarea 
                  rows={2} 
                  placeholder="Enter pre-operative diagnosis" 
                  className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:border-emerald-600 resize-none"
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">Proposed Diagnosis</label>
                <textarea 
                  rows={2} 
                  placeholder="Enter proposed diagnosis" 
                  className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:border-emerald-600 resize-none"
                ></textarea>
              </div>
            </div>

            {/* Special Instructions Full Width */}
            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-800 mb-1.5">Special Instructions / Remarks</label>
              <textarea 
                rows={2} 
                placeholder="Enter any special instructions or remarks" 
                className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:border-emerald-600 resize-none"
              ></textarea>
            </div>
          </section>

          {/* Action Alert Banner and Interactive Button Block */}
          {/* <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
            <div className="w-full md:flex-1 bg-blue-50/70 border border-blue-100 rounded-lg px-4 py-3 flex items-start gap-2.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-600 mt-0.5 shrink-0">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="text-xs font-bold text-blue-800">Check Availability</h4>
                <p className="text-[11px] text-blue-700/80 mt-0.5">Please verify OT room, surgeon and team availability before proceeding.</p>
              </div>
            </div>
            
            <button className="w-full md:w-auto bg-teal-800 hover:bg-teal-900 text-white font-medium text-xs px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm self-stretch md:self-auto">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h3.75a.75.75 0 01.75.75v1.125c0 .414.336.75.75.75h4.5a.75.75 0 01.75.75v10.125a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75.75v1.125a.75.75 0 01-.75.75h-3.75a.75.75 0 01-.75-.75v-1.125a.75.75 0 01-.75-.75h-4.5a.75.75 0 01-.75-.75V5.625a.75.75 0 01.75-.75h4.5a.75.75 0 01.75-.75V3a.75.75 0 01.75-.75zm0 0V4.5m3.75-2.25V4.5M9 10.5h6M9 13.5h6" />
              </svg>
              Check Availability
            </button>
          </div> */}
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: SIDEBAR METRICS PANELS */}
        {/* ========================================================================= */}
        <div className="space-y-5">
          
          {/* Panel 1: OT Room Availability Scheduler */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-bold text-teal-800 mb-3">OT Room Availability</h3>
            
            {/* Calendar Mini Navigation Header */}
            <div className="flex items-center justify-between border border-slate-100 rounded-md p-1 mb-3">
              <button className="p-1 hover:bg-slate-50 text-slate-500 rounded border border-slate-100">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <span className="text-xs font-bold text-slate-800">24 May 2026</span>
              <button className="p-1 hover:bg-slate-50 text-slate-500 rounded border border-slate-100">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            {/* List of Rooms */}
            <div className="space-y-2.5">
              {/* OT-1 Status Card */}
              <div className="border border-slate-100 bg-slate-50/30 rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">OT-1</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">General OT</p>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded">Available</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium text-right mt-1.5">08:00 AM - 08:00 PM</p>
              </div>

              {/* OT-2 Status Card */}
              <div className="border border-slate-100 bg-slate-50/30 rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">OT-2</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Modular OT</p>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded">Available</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium text-right mt-1.5">08:00 AM - 08:00 PM</p>
              </div>

              {/* OT-3 Status Card */}
              <div className="border border-slate-100 bg-slate-50/30 rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">OT-3</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Cardiac OT</p>
                  </div>
                  <span className="text-[10px] bg-orange-50 text-orange-600 font-semibold px-2 py-0.5 rounded">Booked</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium text-right mt-1.5">09:00 AM - 12:00 PM</p>
              </div>

              {/* OT-4 Status Card */}
              <div className="border border-slate-100 bg-slate-50/30 rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">OT-4</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Neuro OT</p>
                  </div>
                  <span className="text-[10px] bg-rose-50 text-rose-600 font-semibold px-2 py-0.5 rounded">Busy</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium text-right mt-1.5">10:00 AM - 02:00 PM</p>
              </div>
            </div>
          </div>

          {/* Panel 2: Live Summary Information */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-bold text-teal-800 mb-4">Booking Summary</h3>
            
            <div className="space-y-3.5 text-xs text-slate-700 font-medium">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  Patient
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  Surgery
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                  OT Room
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  Date & Time
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Duration
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-slate-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  Priority
                </span>
                <span className="text-slate-400 font-normal">-</span>
              </div>
            </div>

            {/* Sticky Warning Footer Box */}
            <div className="mt-5 bg-amber-50 border border-amber-100 rounded-lg p-2.5 flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-amber-600 mt-0.5 shrink-0">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              <p className="text-[10px] text-amber-800 leading-normal">
                Availability is based on current schedule and may change.
              </p>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}