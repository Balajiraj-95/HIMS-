import React, { useState } from 'react';

export default function Equipment() {
  // Mock State representing selected items in the table
  const [selectedEquipment, setSelectedEquipment] = useState([
    'Patient Monitor', 
    'Electrosurgical Unit (ESU)', 
    'Anaesthesia Machine', 
    'Surgical Light', 
    'Suction Machine'
  ]);

  const toggleEquipment = (name) => {
    if (selectedEquipment.includes(name)) {
      setSelectedEquipment(selectedEquipment.filter(item => item !== name));
    } else {
      setSelectedEquipment([...selectedEquipment, name]);
    }
  };

  const equipmentData = [
    { name: 'Patient Monitor', category: 'Monitoring', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '🖥️' },
    { name: 'Electrosurgical Unit (ESU)', category: 'Surgical Devices', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '🖋️' },
    { name: 'Anaesthesia Machine', category: 'Anaesthesia', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '🖨️' },
    { name: 'Surgical Light', category: 'OT Fixtures', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '💡' },
    { name: 'Infusion Pump', category: 'Infusion', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '⚓' },
    { name: 'Suction Machine', category: 'Support Equipment', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '🤖' },
    { name: 'Warming Device', category: 'Patient Care', status: 'In Use', statusColor: 'bg-orange-50 text-orange-600', icon: '🛏️' },
    { name: 'Defibrillator', category: 'Emergency', status: 'Available', statusColor: 'bg-emerald-50 text-emerald-700', icon: '💼' },
  ];

  const selectedList = equipmentData.filter(item => selectedEquipment.includes(item.name));

  return (
    <div className=" bg-white text-slate-700 font-sans antialiased">
      
      {/* ========================================================================= */}
      {/* SECTION HEADER MODULE */}
      {/* ========================================================================= */}
      <div className="flex items-start gap-2.5 mb-4">
        <div className="text-emerald-800 mt-1">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        </div>
        <div>
          <h2 className="text-base font-bold text-emerald-800">Equipment & Resources</h2>
          <p className="text-xs text-slate-500 mt-0.5">Select and reserve the required equipment for this procedure.</p>
        </div>
      </div>

      {/* HORIZONTAL METADATA BAR */}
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
      {/* TWO-COLUMN LAYOUT MAIN AREA */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPONENT: REQUIRED EQUIPMENT LIST TABLE */}
        <div className="lg:col-span-7">
          <h3 className="text-sm font-bold text-slate-900 mb-4">Required Equipment</h3>

          {/* Table Search Filtering Row */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="col-span-2 relative">
              <input 
                type="text" 
                placeholder="Search equipment..." 
                className="w-full text-xs text-slate-800 border border-slate-200 rounded-md pl-8 pr-3 py-2.5 focus:outline-none focus:border-emerald-600 placeholder-slate-400"
              />
              <div className="absolute inset-y-0 left-2.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
            </div>
            <div className="relative">
              <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600 font-medium">
                <option>All Categories</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Main Datatable */}
          <div className="border border-slate-100 rounded-lg overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase border-b border-slate-100 tracking-wider">
                  <th className="py-3 px-4 w-12 text-center"></th>
                  <th className="py-3 px-4">Equipment</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {equipmentData.map((item, index) => {
                  const isChecked = selectedEquipment.includes(item.name);
                  return (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4 text-center">
                        <label className="flex items-center justify-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={isChecked}
                            onChange={() => toggleEquipment(item.name)}
                            className="sr-only peer"
                            disabled={item.status === 'In Use'}
                          />
                          <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors bg-white ${
                            item.status === 'In Use' 
                              ? 'border-slate-200 bg-slate-100 cursor-not-allowed'
                              : 'border-slate-300 peer-checked:border-emerald-600 peer-checked:bg-teal-700'
                          }`}>
                            {isChecked && item.status !== 'In Use' && (
                              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </label>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm bg-slate-50 w-7 h-7 rounded flex items-center justify-center border border-slate-100">{item.icon}</span>
                          <span>{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 font-medium">{item.category}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.statusColor}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Color Indicators Legend Row */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Available
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> In Use
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span> Not Available
            </div>
          </div>

          {/* Footer Guide Subtitle */}
          <div className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-500">
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Only selected available equipment will be reserved.</span>
          </div>
        </div>

        {/* RIGHT COMPONENT: SELECTED LIVE RECAPS & RESOURCES */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Section: Selected Equipment Widget */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-teal-800">Selected Equipment ({selectedList.length})</h3>
              <button 
                onClick={() => setSelectedEquipment([])}
                className="text-xs font-medium text-slate-400 hover:text-red-500 transition-colors bg-slate-50 px-2.5 py-1 rounded"
              >
                Clear All
              </button>
            </div>

            {/* List Array Render Stack */}
            <div className="space-y-2 max-h-[295px] overflow-y-auto pr-1">
              {selectedList.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No equipment selected</p>
              ) : (
                selectedList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 border border-slate-100 rounded-lg bg-white shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 leading-tight">{item.name}</h4>
                        <span className="text-[10px] text-slate-400 font-medium block mt-0.5">{item.category}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleEquipment(item.name)}
                      className="w-6 h-6 rounded bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-600 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Section: Additional Checkbox Resources */}
          <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
            <h3 className="text-sm font-bold text-teal-800 mb-4">Additional Resources</h3>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {['Blood Warmer', 'Instrument Trolley', 'Laparoscopy Tower', 'C-Arm Machine'].map((resource) => (
                <label key={resource} className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-4 h-4 mr-2 rounded border border-slate-300 flex items-center justify-center bg-white peer-checked:border-emerald-600 peer-checked:bg-teal-700 transition-colors">
                    <svg className="w-2.5 h-2.5 text-white scale-0 peer-checked:scale-100 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {resource}
                </label>
              ))}
            </div>
          </div>

          {/* Sticky Notification Disclaimer Box */}
          <div className="bg-blue-50/70 border border-blue-100/60 rounded-xl px-4 py-3 flex items-start gap-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-600 mt-0.5 shrink-0">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-xs font-bold text-blue-800">Equipment will be reserved for this time slot.</p>
              <p className="text-[11px] text-blue-700/80 mt-0.5">Please ensure all required items are selected.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}