import React, { useState } from "react";
import {
  FaUser,
  FaHospitalUser,
  FaShieldAlt,
  FaFileAlt,
} from "react-icons/fa";




const steps = [
  {
    id: 1,
    title: "Patient Information",
    icon: <FaUser size={14} />,
  },
  {
    id: 2,
    title: "Clinical Information",
    icon: <FaHospitalUser size={14} />,
  },
  {
    id: 3,
    title: "Insurance & Payment",
    icon: <FaShieldAlt size={14} />,
  },
  {
    id: 4,
    title: "Additional Information",
    icon: <FaFileAlt size={14} />,
  },
];

function NewPatient() {

  const [currentStep, setCurrentStep] = useState(1);
  return (
    <div className="bg-white rounded-xl p-2">
      {/* Stepper */}
<div className="mb-8 border border-gray-200 rounded-xl bg-white p-6">
  <div className="flex items-center">
    {steps.map((step, index) => (
      <div key={step.id} className="flex items-center flex-1">

        <div className="flex items-center gap-3">

          <div
            className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-semibold
            ${
              currentStep >= step.id
                ? "bg-cyan-600 border-cyan-600 text-white"
                : "bg-white border-gray-300 text-gray-500"
            }`}
          >
            {step.id}
          </div>

          <span
            className={`text-sm font-medium ${
              currentStep >= step.id
                ? "text-cyan-600"
                : "text-gray-500"
            }`}
          >
            {step.title}
          </span>

        </div>

        {index !== steps.length - 1 && (
          <div
            className={`flex-1 h-[2px] mx-4 ${
              currentStep > step.id
                ? "bg-cyan-600"
                : "bg-gray-200"
            }`}
          />
        )}
      </div>
    ))}
  </div>
</div>

   {currentStep === 1 && (
        <>
      <div className="flex items-center gap-2 mb-4">
        <FaUser className="text-cyan-600 text-xl" />
        <h3 className="text-lg font-sans font-semibold text-cyan-600">
          Patient Information
        </h3>
      </div>

      <div className="grid grid-cols-4 gap-5">

    
        {/* Mobile */}
        <div>
          <label className="font-medium text-sm font-sans">
            Mobile Number <span className="text-red-500">*</span>
          </label>

  

            <input
              type="text"
              placeholder="Enter mobile number"
              className="mt-1 w-full text-xs h-9 border border-gray-300 rounded-lg px-4 outline-none focus:ring-1 focus:ring-cyan-500"
            />
        </div>

        {/* Patient Name */}
        <div>
          <label className="font-medium text-sm font-sans">
            Patient Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            placeholder="Enter patient name"
            className="mt-1 w-full text-xs h-9 rounded-lg border border-gray-300 px-4 outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* DOB */}
        <div>
          <label className="font-medium text-sm font-sans">
            Age / DOB <span className="text-red-500">*</span>
          </label>

          <input
            type="date"
            className="mt-1 w-full text-xs h-9 rounded-lg border border-gray-300 px-4 outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="font-medium text-sm font-sans">
            Gender <span className="text-red-500">*</span>
          </label>

          <select className="mt-1 w-full h-9 text-xs rounded-lg border border-gray-300 px-4 outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>


        {/* Email */}
        <div>
          <label className="font-medium text-sm font-sans">Email</label>

          <input
            type="email"
            placeholder="Enter email"
            className="mt-1 w-full text-xs h-9 rounded-lg border border-gray-300 px-4 outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* Blood Group */}
        <div>
          <label className="font-medium text-sm font-sans">Blood Group</label>

          <select className="mt-1 text-xs w-full h-9 rounded-lg border border-gray-300 px-4 outline-none focus:ring-1 focus:ring-cyan-500">
            <option>Select Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
            <option>O+</option>
            <option>O-</option>
          </select>
        </div>

        {/* Patient Type */}
        <div>
          <label className="font-medium text-sm font-sans block mb-2">
            Patient Type
          </label>

          <div className="flex gap-6">
            <label className="flex items-center text-sm font-sans gap-2">
              <input type="checkbox" />
              OPD
            </label>

            <label className="flex items-center text-sm font-sans gap-2">
              <input type="checkbox" />
              IPD
            </label>
          </div>
        </div>

      </div>

   
      <div className="mt-6">
        <label className="font-medium text-sm font-sans">
          Address <span className="text-red-500">*</span>
        </label>

        <textarea
          rows={2}
          placeholder="Enter complete address"
          className="mt-1 w-full rounded-lg border text-xs border-gray-300 p-4 outline-none resize-none focus:ring-1 focus:ring-cyan-500"
        ></textarea>
      </div>
</>
  )}


    {currentStep === 2 && (
        <div>
          {/* Clinical Information Component */}
          <h2>Clinical Information</h2>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          {/* Insurance & Payment Component */}
          <h2>Insurance & Payment</h2>
        </div>
      )}

      {currentStep === 4 && (
        <div>
          {/* Additional Information Component */}
          <h2>Additional Information</h2>
        </div>
      )}

      {/* Previous / Next Buttons */}
<div className="flex justify-end gap-3 mt-8">

  {/* Previous Button */}
  {currentStep > 1 && (
    <button
      onClick={() => setCurrentStep((prev) => prev - 1)}
      className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
    >
      Previous
    </button>
  )}

  {/* Next / Submit Button */}
  {currentStep < 4 ? (
    <button
      onClick={() => setCurrentStep((prev) => prev + 1)}
      className="px-6 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700"
    >
      Next
    </button>
  ) : (
    <button
      className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
    >
      Submit
    </button>
  )}

</div>

    </div>
  );
}

export default NewPatient;