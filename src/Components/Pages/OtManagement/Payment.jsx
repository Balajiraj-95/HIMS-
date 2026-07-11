// import { useState } from "react";

// export default function Payment() {
//   const [activeTab, setActiveTab] = useState("Cash");

//   const tabs = ["Cash", "Card", "Insurance", "Corporate", "Other"];

//   return (
//     <div className="bg-white rounded-xl border border-gray-200 p-5">
//       <div className="flex flex-wrap gap-3 mb-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
//               activeTab === tab
//                 ? "bg-cyan-600 text-white shadow-md"
//                 : "bg-gray-100 text-gray-700 hover:bg-cyan-50"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {activeTab === "Cash" && (
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium">Amount</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Enter Amount"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium">Received By</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Cashier Name"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === "Card" && (
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium">Card Type</label>
//             <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm">
//               <option>Visa</option>
//               <option>MasterCard</option>
//               <option>RuPay</option>
//             </select>
//           </div>

//           <div>
//             <label className="text-sm font-medium">Transaction ID</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Enter Transaction ID"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === "Insurance" && (
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium">Insurance Company</label>
//             <select className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm">
//               <option>Select Insurance</option>
//               <option>Star Health</option>
//               <option>ICICI Lombard</option>
//               <option>HDFC ERGO</option>
//             </select>
//           </div>

//           <div>
//             <label className="text-sm font-medium">Policy Number</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Policy Number"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === "Corporate" && (
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="text-sm font-medium">Corporate Name</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Company Name"
//             />
//           </div>

//           <div>
//             <label className="text-sm font-medium">Employee ID</label>
//             <input
//               className="mt-1 w-full h-9 rounded-lg border border-gray-300 px-3 text-sm"
//               placeholder="Employee ID"
//             />
//           </div>
//         </div>
//       )}

//       {activeTab === "Other" && (
//         <div className="grid grid-cols-2 gap-4">
//           <div className="col-span-2">
//             <label className="text-sm font-medium">Remarks</label>
//             <textarea
//               rows={4}
//               className="mt-1 w-full rounded-lg border border-gray-300 p-3 text-sm"
//               placeholder="Enter payment details..."
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState } from 'react';

export default function Payment() {
  const [preAuth, setPreAuth] = useState('No');
  const [paymentType, setPaymentType] = useState('Cash');

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white min-h-screen text-slate-700 font-sans">
      
      {/* ========================================================================= */}
      {/* INSURANCE INFORMATION SECTION */}
      {/* ========================================================================= */}
      <section className="mb-8">
        {/* Section Header */}
        <div className="flex items-start gap-2.5 mb-6">
          <div className="text-emerald-700 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-emerald-800">Insurance Information</h2>
            <p className="text-xs text-slate-500 mt-0.5">Enter patient insurance details</p>
          </div>
        </div>

        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-4">
          
          {/* Insurance Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Insurance Type <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select insurance type</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Insurance Company */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Insurance Company <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select insurance company</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Policy Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Policy Number <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Enter policy number" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* TPA */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              TPA (if applicable)
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select TPA</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Policy Holder Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Policy Holder Name <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Enter policy holder name" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Relationship with Patient */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Relationship with Patient <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select relationship</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Policy Start Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Policy Start Date
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Select date" 
                className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
            </div>
          </div>

          {/* Policy End Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Policy End Date
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Select date" 
                className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
            </div>
          </div>

          {/* Sum Insured */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Sum Insured
            </label>
            <input 
              type="text" 
              placeholder="Enter sum insured amount" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Available Balance */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Available Balance
            </label>
            <input 
              type="text" 
              placeholder="Enter available balance" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Pre-Authorization Required */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-2.5">
              Pre-Authorization Required
            </label>
            <div className="flex items-center gap-4 py-1.5">
              <label className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                <input 
                  type="radio" 
                  name="preAuth" 
                  checked={preAuth === 'Yes'} 
                  onChange={() => setPreAuth('Yes')} 
                  className="sr-only peer"
                />
                <div className="w-4 h-4 mr-2 rounded-full border border-slate-300 flex items-center justify-center peer-checked:border-emerald-600 peer-checked:bg-white">
                  <div className="w-2 h-2 rounded-full bg-emerald-600 scale-0 peer-checked:scale-100 transition-transform"></div>
                </div>
                Yes
              </label>
              <label className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                <input 
                  type="radio" 
                  name="preAuth" 
                  checked={preAuth === 'No'} 
                  onChange={() => setPreAuth('No')} 
                  className="sr-only peer"
                />
                <div className="w-4 h-4 mr-2 rounded-full border border-slate-300 flex items-center justify-center peer-checked:border-emerald-600 peer-checked:bg-white">
                  <div className="w-2 h-2 rounded-full bg-emerald-600 scale-100 transition-transform"></div>
                </div>
                No
              </label>
            </div>
          </div>

          {/* Pre-Auth Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Pre-Auth Status
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select status</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

        </div>

        {/* Insurance Remarks & File Upload Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Insurance Remarks
            </label>
            <textarea 
              rows={3} 
              placeholder="Enter insurance remarks" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 resize-none focus:outline-none focus:border-emerald-600"
            ></textarea>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Upload Documents
            </label>
            <div className="border border-dashed border-slate-300 rounded-md p-4 bg-slate-50/50 flex flex-col items-center justify-center text-center h-[86px] cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-1.5 text-emerald-700 font-semibold text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
                <span>Click to upload</span>
              </div>
              <p className="text-[10px] font-medium text-slate-700 mt-1">Policy copy / Insurance card</p>
              <p className="text-[9px] text-slate-400 mt-0.5">(JPG, PNG, PDF - Max. 5MB)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Separator Line */}
      <hr className="border-slate-100 my-6" />

      {/* ========================================================================= */}
      {/* PAYMENT INFORMATION SECTION */}
      {/* ========================================================================= */}
      <section>
        {/* Section Header */}
        <div className="flex items-start gap-2.5 mb-6">
          <div className="text-emerald-700 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6A2.25 2.25 0 0118.75 20.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18-3a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3h18V6z" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-emerald-800">Payment Information</h2>
            <p className="text-xs text-slate-500 mt-0.5">Enter payment details</p>
          </div>
        </div>

        {/* Row 1: Payment Type Checkboxes, Mode, Currency */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end mb-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-800 mb-3">
              Payment Type <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap items-center gap-5">
              {['Cash', 'Card', 'Insurance', 'Corporate', 'Other'].map((type) => (
                <label key={type} className="flex items-center text-xs text-slate-800 font-medium cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={paymentType === type}
                    onChange={() => setPaymentType(type)}
                    className="sr-only peer"
                  />
                  <div className="w-4 h-4 mr-2 rounded border border-slate-300 flex items-center justify-center bg-white peer-checked:border-emerald-600 peer-checked:bg-emerald-600 transition-colors">
                    {paymentType === type && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* Payment Mode */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Payment Mode
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>Select payment mode</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* Currency */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Currency
            </label>
            <div className="relative">
              <select className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-emerald-600">
                <option>INR (₹)</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Financial Metrics Calculations */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
          {/* Estimated Amount */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Estimated Amount (₹) <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Enter estimated amount" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Discount */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Discount (₹)
            </label>
            <input 
              type="text" 
              placeholder="Enter discount amount" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Tax */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Tax (₹)
            </label>
            <input 
              type="text" 
              placeholder="Enter tax amount" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Payable Amount */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Payable Amount (₹) <span className="text-red-500">*</span>
            </label>
            <div className="w-full text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 flex items-center">
              0.00
            </div>
          </div>
        </div>

        {/* Row 3: Final Meta Information */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Amount Paid */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Amount Paid (₹)
            </label>
            <input 
              type="text" 
              placeholder="Enter amount paid" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Payment Date */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Payment Date
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Select date" 
                className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
              />
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
            </div>
          </div>

          {/* Transaction / Reference No. */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Transaction / Reference No.
            </label>
            <input 
              type="text" 
              placeholder="Enter transaction no." 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Payment Remarks */}
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
              Payment Remarks
            </label>
            <input 
              type="text" 
              placeholder="Enter payment remarks" 
              className="w-full text-xs placeholder-slate-400 border border-slate-200 rounded-md px-3 py-2.5 focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>
      </section>

    </div>
  );
}