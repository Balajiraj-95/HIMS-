// import React from "react";
// import { FaPills, FaClock } from "react-icons/fa";

// function Medication() {
//   const medicationData = [
//     {
//       date: "30.10.2026",
//       day: "Saturday",
//       medicines: [
//         {
//           name: "ADCO-AMOXYCILLIN",
//           doses: [
//             {
//               session: "Morning",
//               time: "08:00 AM",
//               info: "500 mg",
//               status: "Given",
//             },
//             {
//               session: "Afternoon",
//               time: "01:00 PM",
//               info: "1 Tablet",
//               status: "Given",
//             },
//             {
//               session: "Evening",
//               time: "07:00 PM",
//               info: "IV Dose",
//               status: "Pending",
//             },
//           ],
//         },

//         {
//           name: "AMOXIL",
//           doses: [
//             {
//               session: "Morning",
//               time: "09:00 AM",
//               info: "650 mg",
//               status: "Given",
//             },
//             {
//               session: "Afternoon",
//               time: "02:00 PM",
//               info: "BD",
//               status: "Given",
//             },
//             {
//               session: "Evening",
//               time: "08:00 PM",
//               info: "SOS",
//               status: "Missed",
//             },
//           ],
//         },

//         {
//           name: "AUSTELL-PARACETAMOL",
//           doses: [
//             {
//               session: "Morning",
//               time: "07:30 AM",
//               info: "1 Tablet",
//               status: "Given",
//             },
//             {
//               session: "Evening",
//               time: "06:30 PM",
//               info: "650 mg",
//               status: "Pending",
//             },
//           ],
//         },
//       ],
//     },

//     {
//       date: "28.10.2026",
//       day: "Thursday",
//       medicines: [
//         {
//           name: "ZOXIL S",
//           doses: [
//             {
//               session: "Morning",
//               time: "08:30 AM",
//               info: "100 ml/hr",
//               status: "Given",
//             },
//             {
//               session: "Afternoon",
//               time: "01:30 PM",
//               info: "IV",
//               status: "Given",
//             },
//             {
//               session: "Evening",
//               time: "07:30 PM",
//               info: "500 mg",
//               status: "Pending",
//             },
//           ],
//         },
//       ],
//     },

//     {
//       date: "27.10.2026",
//       day: "Wednesday",
//       medicines: [
//         {
//           name: "ADCO-AMOXYCILLIN",
//           doses: [
//             {
//               session: "Morning",
//               time: "08:00 AM",
//               info: "TID",
//               status: "Given",
//             },
//             {
//               session: "Afternoon",
//               time: "02:00 PM",
//               info: "650 mg",
//               status: "Pending",
//             },
//             {
//               session: "Evening",
//               time: "08:30 PM",
//               info: "1 Tablet",
//               status: "Given",
//             },
//           ],
//         },
//       ],
//     },
//   ];

//   const getStatusStyle = (status) => {
//     switch (status) {
//       case "Given":
//         return "bg-green-100 text-green-600";

//       case "Pending":
//         return "bg-orange-100 text-orange-600";

//       case "Missed":
//         return "bg-red-100 text-red-600";

//       default:
//         return "bg-gray-100 text-gray-600";
//     }
//   };

//   return (
//     <div className="bg-white border border-[#e9edf5] rounded-[22px] overflow-hidden">
//       {/* HEADER */}
//       <div className="px-5 py-4 border-b border-[#edf1f7] flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#5b5bd6]">
//             <FaPills className="text-[18px]" />
//           </div>

//           <div>
//             <h2 className="text-[18px] font-bold text-[#111827]">Medication</h2>

//             <p className="text-[12px] text-[#6b7280] mt-1">
//               Inpatient Medication Administration Record
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="bg-green-100 text-green-600 text-[12px] font-semibold px-3 py-2 rounded-xl">
//             18 Given
//           </div>

//           <div className="bg-orange-100 text-orange-600 text-[12px] font-semibold px-3 py-2 rounded-xl">
//             4 Pending
//           </div>

//           <div className="bg-red-100 text-red-600 text-[12px] font-semibold px-3 py-2 rounded-xl">
//             1 Missed
//           </div>
//         </div>
//       </div>

//       {/* TABLE HEADER */}
//       <div className="overflow-x-auto">
//         <div className="overflow-x-auto">
//           <div className="min-w-[860px]">
//             {/* TABLE HEADER */}
//             <div className="grid grid-cols-[120px_140px_repeat(4,110px)] gap-3 px-5 py-4 bg-[#f8fafc] border-b border-[#edf1f7]">
//               <h3 className="text-[12px] font-bold text-[#374151]">Date</h3>

//               <h3 className="text-[12px] font-bold text-[#374151]">
//                 Medicine Name
//               </h3>

//               {["Morning", "Afternoon", "Evening", "Night"].map(
//                 (time, index) => (
//                   <h3
//                     key={index}
//                     className="text-[12px] font-bold text-[#374151]"
//                   >
//                     {time}
//                   </h3>
//                 ),
//               )}
//             </div>

//             {/* CONTENT */}
//             <div className="divide-y divide-[#edf1f7]">
//               {medicationData.map((group, index) => (
//                 <div key={index} className="p-5">
//                   {group.medicines.map((medicine, medIndex) => (
//                     <div
//                       key={medIndex}
//                       className="grid grid-cols-[120px_140px_repeat(4,110px)] gap-3 mb-4 last:mb-0"
//                     >
//                       {/* DATE */}
//                       <div>
//                         {medIndex === 0 && (
//                           <>
//                             <p className="text-[12px] font-semibold text-[#111827]">
//                               {group.date}
//                             </p>

//                             <p className="text-[11px] text-[#6b7280] mt-1">
//                               ({group.day})
//                             </p>
//                           </>
//                         )}
//                       </div>

//                       {/* MEDICINE */}
//                       <div className="w-[140px]">
//                         <p className="text-[12px] font-semibold text-[#111827] leading-4">
//                           {medicine.name}
//                         </p>
//                       </div>

//                       {/* DOSE CARDS */}
//                       {[0, 1, 2, 3].map((doseIndex) => {
//                         const dose = medicine.doses[doseIndex];

//                         return (
//                           <div key={doseIndex}>
//                             {dose ? (
//                               <div className="bg-[#f8fafc] border border-[#edf1f7] rounded-lg p-2 min-h-[72px] w-[105px]">
//                                 {/* TIME */}
//                                 <div className="flex items-center gap-1 text-[#6b7280]">
//                                   <FaClock className="text-[9px]" />

//                                   <p className="text-[10px] font-medium">
//                                     {dose.time}
//                                   </p>
//                                 </div>

//                                 {/* INFO */}
//                                 <p className="text-[11px] text-[#111827] font-semibold mt-2">
//                                   {dose.info}
//                                 </p>

//                                 {/* STATUS */}
//                                 <div
//                                   className={`inline-flex mt-2 text-[9px] font-semibold px-2 py-[3px] rounded-md ${getStatusStyle(
//                                     dose.status,
//                                   )}`}
//                                 >
//                                   {dose.status}
//                                 </div>
//                               </div>
//                             ) : (
//                               <div className="bg-[#f9fafb] border border-dashed border-[#e5e7eb] rounded-lg h-[72px] w-[105px]" />
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Medication;



import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const medications = [
  {
    medicine: "Paracetamol",
    dose: "650 mg",
    route: "Oral",
    frequency: "TID",
    dosage: "1-1-1",
    takenBy: "After Food",
    start: "01 Jul 2026",
    end: "05 Jul 2026",
    status: "Pending",
    doctor: "Dr. Hari",
    nurse: "Nurse Smith",
    shift: "Morning",
  },
  {
    medicine: "Ceftriaxone",
    dose: "1 g",
    route: "IV",
    frequency: "BD",
    dosage: "1-1-0",
    takenBy: "Before Food",
    start: "01 Jul 2026",
    end: "07 Jul 2026",
    status: "Completed",
    doctor: "Dr. Hari",
    nurse: "Nurse Johnson",
    shift: "Afternoon",
  },
  {
    medicine: "Pantoprazole",
    dose: "40 mg",
    route: "IV",
    frequency: "OD",
    dosage: "1-0-1",
    takenBy: "Before Food",
    start: "01 Jul 2026",
    end: "06 Jul 2026",
    status: "Completed",
    doctor: "Dr. Hari",
    nurse: "Nurse Brown",
    shift: "Night",
  },
];



export default function Medication() {

const [selectedTab, setSelectedTab] = useState("All");
const filteredData =
  selectedTab === "All"
    ? medications
    : medications.filter((item) => item.shift === selectedTab);
  return (
    <>
<div className="mb-4 flex border w-fit rounded-lg">
  {["All", "Morning", "Afternoon", "Night"].map((tab) => (
    <button
      key={tab}
      onClick={() => setSelectedTab(tab)}
      className={`rounded-lg px-5 py-2 text-sm font-medium transition ${
        selectedTab === tab
          ? "bg-teal-600 text-white"
          : " bg-white text-gray-600 hover:bg-gray-100"
      }`}
    >
      {tab}
    </button>
  ))}
</div>
    <div className="overflow-x-auto rounded-lg border bg-white">
      <table className="min-w-full text-xs">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th className="p-3 text-left">Medication</th>
            <th className="p-3 text-left">Dose</th>
            <th className="p-3 text-left">Route</th>
            <th className="p-3 text-left">Frequency</th>
            <th className="p-3 text-left">Dosage</th>
            <th className="p-3 text-left">Taken By</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Doctor</th>
            <th className="p-3 text-left">Nurse</th>
            <th className="p-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((item, i) => (
            <tr key={i} className="border-t hover:bg-gray-50">
              <td className="p-3 font-medium">{item.medicine}</td>
              <td className="p-3">{item.dose}</td>
              <td className="p-3">{item.route}</td>
              <td className="p-3">{item.frequency}</td>
              <td className="p-3">{item.dosage}</td>
              <td className="p-3">{item.takenBy}</td>

              <td className="p-3">
                <span
                  className={`rounded px-2 py-1 text-[10px] ${
                    item.status === "Completed"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {item.status}
                </span>
              </td>

              <td className="p-3">{item.doctor}</td>
              <td className="p-3">{item.nurse}</td>

              <td className="p-3">
                <div className="flex justify-center gap-2">
                  <button className="rounded border p-1.5 text-blue-600">
                    <FiEdit2 />
                  </button>

                  <button className="rounded border p-1.5 text-red-500">
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}