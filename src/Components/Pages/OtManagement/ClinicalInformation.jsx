import React from 'react'
import { FaHeartbeat, FaProcedures, FaStethoscope } from 'react-icons/fa'

function ClinicalInformation() {
  return (
    <div>
          <div className="flex items-center gap-2 mt-3">
        <FaProcedures className="text-cyan-600 text-xl" />
        <h3 className="text-base font-semibold text-cyan-600 font-sans">
          OT Booking & Surgical Team
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-x-8 gap-y-5 mt-5">

  
        {/* OT Room */}
        <div>
          <label className="text-sm font-medium font-sans">
            OT Room
            <span className="text-red-500">*</span>
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select OT Room</option>
            <option>OT - 01</option>
            <option>OT - 02</option>
            <option>OT - 03</option>
          </select>
        </div>

             {/* Date & Time */}
          <div>
      <label className="text-sm font-medium font-sans">
        Surgery Date
      </label>
      <input
        type="date"
        className="w-full h-9 mt-1 rounded-lg border border-gray-300 px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500"
      />
    </div>
   
<div className="flex gap-3">
     <div>
      <label className="text-sm font-medium font-sans">
        From Time
      </label>
      <input
        type="time"
        className="w-full mt-1 h-9 rounded-lg border border-gray-300 px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500"
      />
    </div>

    {/* To Time */}
    <div>
      <label className="text-sm font-medium font-sans">
        To Time
      </label>
      <input
        type="time"
        className="w-full mt-1 h-9 rounded-lg border border-gray-300 px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500"
      />
    </div>
</div>
    {/* Expected Duration */}
        <div>
          <label className="text-sm font-medium font-sans">
            Expected Duration
            <span className="text-red-500">*</span>
          </label>

          <input
            type="time"
            className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>
    

        {/* Priority */}
        <div>
          <label className="text-sm font-medium font-sans">
            Priority
            <span className="text-red-500">*</span>
          </label>

          <div className="flex gap-8 mt-3">

            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="priority"
                defaultChecked
                className="accent-cyan-600"
              />
              Normal
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="priority"
                className="accent-cyan-600"
              />
              Urgent
            </label>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name="priority"
                className="accent-cyan-600"
              />
              Emergency
            </label>

          </div>
        </div>
    {/* Surgeon */}
        <div>
          <label className="text-sm font-medium font-sans">
            Surgeon
            <span className="text-red-500">*</span>
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Surgeon</option>
            <option>Dr. Rajesh</option>
            <option>Dr. Ravi</option>
          </select>
        </div>
        {/* Assistant Surgeon */}
        <div>
          <label className="text-sm font-medium font-sans">
            Assistant Surgeon
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Assistant Surgeon</option>
            <option>Dr. Suresh</option>
            <option>Dr. Mahesh</option>
          </select>
        </div>

        
        {/* Anesthetist */}
        <div>
          <label className="text-sm font-medium font-sans">
            Anesthetist
            <span className="text-red-500">*</span>
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Anesthetist</option>
            <option>Dr. Kumar</option>
            <option>Dr. Arun</option>
          </select>
        </div>

        {/* Anesthesia Type */}
        <div>
          <label className="text-sm font-medium font-sans">
            Anesthesia Type
            <span className="text-red-500">*</span>
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Anesthesia Type</option>
            <option>General</option>
            <option>Local</option>
            <option>Regional</option>
          </select>
        </div>
{/* Scrub Nurse */}
<div>
  <label className="text-sm font-medium font-sans">
    Scrub Nurse
    <span className="text-red-500">*</span>
  </label>

  <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
    <option>Select Scrub Nurse</option>
    <option>Nurse Priya</option>
    <option>Nurse Kavitha</option>
    <option>Nurse Divya</option>
    <option>Nurse Anitha</option>
  </select>
</div>

{/* Circulating Nurse */}
<div>
  <label className="text-sm font-medium font-sans">
    Circulating Nurse
    <span className="text-red-500">*</span>
  </label>

  <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
    <option>Select Circulating Nurse</option>
    <option>Nurse Meena</option>
    <option>Nurse Lakshmi</option>
    <option>Nurse Ramya</option>
    <option>Nurse Swathi</option>
  </select>
</div>
        {/* OT Technician */}
        <div>
          <label className="text-sm font-medium font-sans">
            OT Technician
          </label>

          <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select OT Technician</option>
            <option>Technician 1</option>
            <option>Technician 2</option>
          </select>
        </div>
      </div>

            <div className="flex items-center gap-2 mt-5">
    <FaStethoscope className="text-cyan-600 text-xl" />
    <h3 className="text-base font-semibold text-cyan-600 font-sans">
      Clinical Information
    </h3>
  </div>

  <div className="grid grid-cols-3 gap-5 mt-3">

    {/* Chief Complaint */}
    <div>
      <label className="font-medium text-sm">Chief Complaint</label>
      <input
      
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  p-3 text-xs outline-none resize-none"
      />
    </div>

    {/* ICD Code */}
    <div>
      <label className="font-medium text-sm">ICD Code</label>
      <input
   
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>
    
    {/* Allergies */}
    <div>
      <label className="font-medium text-sm">Allergies</label>
      <input
        type="text"
      
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>



{/* Pre-operative Diagnosis */}
<div>
  <label className="font-medium text-sm">
    Pre-operative Diagnosis
  </label>
  <textarea
    rows={2}
    placeholder="Enter pre-operative diagnosis"
    className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-xs outline-none resize-none"
  />
</div>

{/* Post-operative Diagnosis */}
<div>
  <label className="font-medium text-sm">
    Post-operative Diagnosis
  </label>
  <textarea
    rows={2}
    placeholder="Enter post-operative diagnosis"
    className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-xs outline-none resize-none"
  />
</div>

{/* Clinical Notes */}
<div>
  <label className="font-medium text-sm">
    Clinical Notes
  </label>
  <textarea
    rows={2}
    placeholder="Enter clinical notes, patient condition, operative findings, special instructions..."
    className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-xs outline-none resize-none"
  />
</div>


 
  </div>


  {/* Divider */}
  <div className="border-t my-8"></div>

  {/* Vitals */}
  {/* <div className="flex items-center gap-2 mb-5">
    <FaHeartbeat className="text-red-500 text-xl" />
    <h3 className="text-lg font-semibold text-red-500 font-sans">
      Vitals
    </h3>
  </div>

  <div className="grid grid-cols-4 gap-5">

    <div>
      <label className="font-medium text-sm">BP (mmHg)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">Pulse (bpm)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">Respiratory Rate (rpm)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">Temperature (°F)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">Weight (kg)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">Height (cm)</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

    <div>
      <label className="font-medium text-sm">BMI</label>
      <input
        className="mt-1 w-full h-9 rounded-lg border border-gray-300  px-4 text-xs outline-none"
      />
    </div>

  </div> */}

    </div>
  )
}

export default ClinicalInformation