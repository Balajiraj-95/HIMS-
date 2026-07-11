import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaClipboardList,
  FaFileMedical,
  FaHeartbeat,
  FaPills,
  FaFlask,
  FaXRay,
  FaProcedures,
  FaUserNurse,
  FaFileInvoiceDollar,
  FaFileAlt,
  FaHospital,
  FaMoneyCheckAlt,
  FaBed,
  FaNotesMedical,
  FaPrescriptionBottleAlt,
  FaStream,
  FaUserMd,
  FaTimes,
} from "react-icons/fa";
import Overview from "./Overview";
import Medication from "./Medication";
import Labs from "./Labs";
import Operation from "./Operation";
import ConsultantRegister from "./ConsultantRegister";
import NursingNotes from "./NurseNotes";
import TimeLine from "./TimeLine";
import Prescription from "./Prescription";
import Charges from "./Charges";
import TreatmentHistory from "./TreatmentHistory";
import DischargeSummary from "./DischargeSummary";
import ClinicalNotes from "./ClinicalNotes";
import Billingsummary from "./Billingsummary";
import Vitals from "./Vitals";
import { IoBedOutline } from "react-icons/io5";
import { LuCalendarDays } from "react-icons/lu";
import Orders from "./Orders";
import Radiology from "./Radiology";
import MedicalHistory from "../Patients/MedicalHistory";
import Layout from "../../Layout/Layout";

function IPDetails() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [openClaimModal, setOpenClaimModal] = useState(false);
  const tabs = [
    { name: "Overview", icon: <FaClipboardList /> },
    { name: "Vitals", icon: <FaHeartbeat /> },
    { name: "Medical History", icon: <FaNotesMedical /> },

    { name: "Medication", icon: <FaPills /> },

    { name: "Labs", icon: <FaFlask /> },
    { name: "Radiology", icon: <FaXRay /> },

    { name: "Orders", icon: <FaProcedures /> },


    { name: "Doctor / Nurse Notes", icon: <FaUserMd /> },

    // { name: "Nursing Notes", icon: <FaUserNurse /> },

    { name: "Timeline", icon: <FaStream /> },

    // { name: "Prescription", icon: <FaPrescriptionBottleAlt /> },

    { name: "Charges", icon: <FaFileInvoiceDollar /> },

    { name: "Treatment History", icon: <FaNotesMedical /> },


    { name: "Billing", icon: <FaMoneyCheckAlt /> },
        { name: "Discharge Summary", icon: <FaBed /> },

  ];

  const [patient, setPatient] = useState({
  name: "Ravi Kumar",
  uhid: "UHID001245",
  aadhaar: "123456789012",
  age: 32,
  gender: "Male",
  mobile: "9876543210",
});

  return (
    <Layout>
    <div className="min-h-screen p-[12px] font-sans">
      {/* ================= HEADER ================= */}
      <div className="bg-white border border-[#e9edf5] rounded-lg overflow-hidden">
        <div className="grid grid-cols-12">
          {/* LEFT */}
      <div className="col-span-5 flex items-center gap-4 border-r border-[#edf1f7] px-6 py-3">
  <img
    src="https://randomuser.me/api/portraits/men/32.jpg"
    alt="Ravi Kumar"
    className="h-[75px] w-[75px] rounded-full border-[5px] border-[#dff7e8] object-cover"
  />

  <div className="flex-1 mb-2">
    {/* Patient Name */}
    <h1 className="text-lg font-bold font-sans leading-[42px] text-[#111827]">
      Ravi Kumar
    </h1>

    {/* Basic Details */}
    <div className="flex items-center gap-5 text-xs font-bold font-sans text-[#4b5563]">
      <span>45 Years / Male</span>
      <span>UHID: UHID-2026-10234</span>
      <span>Blood Group: B+</span>
    </div>

    {/* Ward / Room / Bed */}
    <div className="mt-4 flex items-center gap-2">
      <IoBedOutline className="text-lg text-teal-500" />
      <span className="text-xs font-sans text-gray-700">
        <span className="font-semibold">Ward A</span>
        <span className="mx-1 text-gray-400">/</span>
        Room 12
        <span className="mx-1 text-gray-400">/</span>
        <span className="font-semibold text-teal-600">Bed B-12</span>
      </span>
    </div>

    {/* Contact Details */}
    <div className="mt-5 flex items-center gap-8">
      <div className="flex items-center gap-2 text-xs font-semibold font-sans text-[#374151]">
        <FaPhoneAlt className="text-xs text-[#5b5bd6]" />
        <span>9876543210</span>
      </div>

      <div className="flex items-center gap-2 text-xs font-semibold font-sans text-[#374151]">
        <FaEnvelope className="text-xs text-[#5b5bd6]" />
        <span>ravikumar@gmail.com</span>
      </div>
    </div>
  </div>
</div>

          {/* RIGHT */}
          <div className="col-span-7 grid grid-cols-3">
            <div className="px-6 py-5 border-r border-[#edf1f7]">
              <p className="text-[13px] text-[#6b7280]">IP Number</p>

              <h2 className="text-sm font-sans font-bold text-[#10b981] mt-2">
                IP-2026-01568
              </h2>

              <p className="text-[13px] text-[#6b7280] mt-2">Department</p>

              <h3 className="text-sm font-sans font-semibold mt-1">
                Cardiology
              </h3>
           <p className="text-xs font-sans font-semibold text-[#6b7280] mt-4">
                Patient Status
              </p>

              <span className="inline-flex bg-[#dcfce7] text-[#16a34a] text-sm font-medium px-3 py-1 rounded-lg mt-2">
                Stable
              </span>
            </div>

            <div className="px-6 py-5 border-r border-[#edf1f7]">
              <p className="text-xs font-sans font-semibold text-[#6b7280]">
                Admission Date & Time
              </p>

              <h3 className="text-sm font-sans font-semibold mt-2">
                15 Jan 2026, 10:30 AM
              </h3>

              <p className="text-xs font-sans font-semibold text-[#6b7280] mt-2">
                Treatment Doctor
              </p>

              <h3 className="text-sm font-sans font-semibold mt-1">
                Dr. Sharma
              </h3>
               <div className="flex items-center gap-3 mt-3">
    {/* <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
      <FaUserNurse className="text-lg text-emerald-600" />
    </div> */}
    <div>
      <p className="text-xs text-gray-500">Assigned Nurse</p>
      <p className="text-sm font-semibold text-gray-800 mt-2">
        Priya S.
      </p>
    </div>
  </div>
            </div>

            <div className="px-6 py-5">
               <div className="mt- flex flex-col gap-3">
                <p className="text-xs text-gray-500 font-sans font-semibold">Insurance</p>
                <h2 className="text-sm font-sans font-bold text-[#10b981]">
                  Star Health Insurance
                </h2>
                <h3 className="text-sm font-sans font-semibold ">
                  INR 5,00,000
                </h3>
                <button
                  className="bg-[#5b5bd6] text-white px-2 py-1 rounded-lg text-xs font-sans font-semibold hover:bg-[#4a48b0] w-fit"
                  onClick={() => setOpenClaimModal(true)}
                >
                  Fill Claim Form
                </button>
              </div>

        
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN ================= */}
      <div className="gap-3 mt-3">
        {/* LEFT */}
        <div className="col-span-9 space-y-3">
          {/* TABS */}
          <div className="bg-white border border-[#e9edf5] rounded-[22px] h-[58px] px-5 flex items-center gap-10 overflow-x-auto scrollHide">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(tab.name)}
                className={`flex items-center gap-2 h-full whitespace-nowrap text-[13px] transition-all duration-200 ${
                  activeTab === tab.name
                    ? "border-b-[2px] border-[#5b5bd6] font-bold text-[#5b5bd6]"
                    : "text-blue-950 font-semibold hover:text-[#5b5bd6]"
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </div>

          <div className="mt-4 ">
            {activeTab === "Overview" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  {/* <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select> */}
                </div>
                <hr className="mb-2" />
                <Overview />
              </div>
            )}

            {activeTab === "Vitals" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                 <div className="flex justify-between mb-2">
                  <p className="text-lg font-bold text-[#3b3f97]">Vitals</p>
                  <div className="flex justify-end gap-3">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  {/* <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select> */}
                  </div>
                </div>
                    <hr className="mb-2" />
                <Vitals />
                 </div>
            )}


            {activeTab === "Medication" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                   <div className="flex justify-between mb-2">
                  <p className="text-lg font-bold text-[#3b3f97]">Medication</p>
                  <div className="flex justify-end gap-3">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  {/* <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select> */}
                  </div>
                </div>
                <hr className="mb-2" />
                <Medication />
              </div>
            )}

                {activeTab === "Medical History" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
           
                <MedicalHistory />
              </div>
            )}

            {activeTab === "Labs" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
           
                <Labs />
              </div>
            )}

               {activeTab === "Radiology" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
           
                <Radiology />
              </div>
            )}

            {activeTab === "Orders" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                {/* <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div> */}
                {/* <hr className="mb-2" /> */}
                <Orders />
              </div>
            )}

            {activeTab === "Doctor / Nurse Notes" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5 h-[1000px] overflow-y-auto scrollHide">
                {/* <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div>
                <hr className="mb-2" /> */}
                {/* <ConsultantRegister/> */}
                <ClinicalNotes />
              </div>
            )}

            {/* {activeTab === "Nursing Notes" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div>
                <hr className="mb-2" />
                <NursingNotes />
              </div>
            )} */}

            {activeTab === "Timeline" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5 h-[1000px] overflow-y-auto scrollHide">
                {/* <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div>
                <hr className="mb-2" /> */}
                <TimeLine />
              </div>
            )}

            {/* {activeTab === "Prescription" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div>
                <hr className="mb-2" />
                <Prescription />
              </div>
            )} */}

            {activeTab === "Charges" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
           
                <Charges />
              </div>
            )}

            {activeTab === "Treatment History" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                {/* <div className="flex justify-end gap-3 mb-2">
                  <input
                    type="date"
                    className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
                  />
                  <select className="h-8 min-w-[140px] cursor-pointer rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]">
                    <option>IP1</option>
                    <option>IP2</option>
                    <option>IP3</option>
                    <option>IP4</option>
                  </select>
                </div>
                <hr className="mb-2" /> */}
                <TreatmentHistory />
              </div>
            )}

            {activeTab === "Discharge Summary" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5 h-[1000px] overflow-y-auto scrollHide">
                <DischargeSummary />
              </div>
            )}

            {activeTab === "Billing" && (
              <div className="bg-white rounded-[22px] border border-[#e9edf5] p-5">
                <Billingsummary />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        {/* <div className="col-span-3 space-y-3"> */}
          {/* <div className="bg-white border border-[#e9edf5] rounded-[22px] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#edf1f7]">
              <h2 className="text-[14px] font-bold">ALERTS & RISK</h2>
            </div>

            <div className="p-4 space-y-3">
              {[
                [
                  "Drug Allergy",
                  "Penicillin",
                  "bg-[#fff1f2]",
                  "text-[#ef4444]",
                ],
                ["Fall Risk", "Medium", "bg-[#fff7ed]", "text-[#f97316]"],
                ["DNR Status", "Not Set", "bg-[#eff6ff]", "text-[#3b82f6]"],
                ["Critical Alerts", "None", "bg-[#f0fdf4]", "text-[#22c55e]"],
              ].map((item, i) => (
                <div
                  key={i}
                  className={`${item[2]} ${item[3]} rounded-xl px-4 py-3 flex justify-between text-[13px]`}
                >
                  <p>{item[0]}</p>
                  <p>{item[1]}</p>
                </div>
              ))}

              <button className="w-full border border-[#e5e7eb] rounded-xl py-3 text-[#5b5bd6] text-[13px] font-medium">
                View All Alerts
              </button>
            </div>
          </div> */}

          {/* <div className="bg-white border border-[#e9edf5] rounded-[22px] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#edf1f7]">
              <h2 className="text-[14px] font-bold">PENDING TASKS</h2>
            </div>

            <div className="p-4 space-y-3">
              {[
                ["Lab Reports", "2 Pending"],
                ["Doctor Review", "Today, 5 PM"],
                ["Medication Review", "Tonight"],
                ["Physiotherapy", "Tomorrow"],
              ].map((item, i) => (
                <div
                  key={i}
                  className="border border-[#edf1f7] rounded-xl px-3 py-3 flex justify-between text-[13px]"
                >
                  <p>{item[0]}</p>

                  <p className="text-[#6b7280]">{item[1]}</p>
                </div>
              ))}

              <button className="w-full border border-[#e5e7eb] rounded-xl py-3 text-[#5b5bd6] text-[13px] font-medium">
                View All Tasks
              </button>
            </div>
          </div> */}

          {/* BILLING */}
          {/* <div className="bg-white border border-[#e9edf5] rounded-[22px] overflow-hidden">
              <div className="px-4 py-3 border-b border-[#edf1f7]">
                <h2 className="text-[14px] font-bold">BILLING SUMMARY</h2>
              </div>

              <div className="p-4 space-y-5 text-[13px]">
                {[
                  ["Insurance", "Star Health"],
                  ["Approval Status", "Approved"],
                  ["Package", "Cardiac Care Package"],
                  ["Advance Paid", "INR25,000"],
                  ["Current Bill", "INR48,750"],
                  ["Pending Amount", "INR23,750"],
                ].map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <p className="text-[#6b7280]">{item[0]}</p>

                    <p
                      className={`font-medium ${
                        item[0] === "Pending Amount"
                          ? "text-[#ef4444]"
                          : item[0] === "Approval Status"
                            ? "text-[#22c55e]"
                            : ""
                      }`}
                    >
                      {item[1]}
                    </p>
                  </div>
                ))}

                <button className="w-full border border-[#e5e7eb] rounded-xl py-3 text-[#5b5bd6] text-[13px] font-medium">
                  View Billing Details
                </button>
              </div>
            </div> */}
        {/* </div> */}
      </div>
      {/* ================= TAB CONTENT ================= */}

      {/* CLAIM FORM MODAL */}
      {openClaimModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-5">
          <div className="bg-white rounded-[24px] w-full max-w-[900px] max-h-[90vh] overflow-hidden flex flex-col">
            {/* HEADER */}
            <div className="px-6 py-2 border-b border-[#edf1f7] flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-lg font-sans font-bold text-[#111827]">
                  Insurance Claim Form
                </h2>

                <p className="text-xs font-sans text-[#6b7280] mt-1">
                  Fill insurance details for cashless / reimbursement claim
                </p>
              </div>

              <button
                onClick={() => setOpenClaimModal(false)}
                className="w-10 h-10 rounded-xl bg-[#f4f6fb] flex items-center justify-center text-[#6b7280]"
              >
                <FaTimes />
              </button>
            </div>

            {/* BODY */}
            <div className="flex-1 overflow-y-auto scrollHide p-3">
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Patient Information
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* Patient Name */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Patient Name
                    </label>
                    <input
                      type="text"
                      value={patient.name}
                      placeholder="Enter patient name"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* UHID */}
                  <div>
                    <label className="text-[13px] font-semibold">UHID</label>
                    <input
                      type="text"
                      value={patient.uhid}
                      placeholder="Enter UHID number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">
                      Aadhaar Number
                    </label>

                    <input
                      type="text"
                      value={patient.aadhaar}
                      placeholder="Enter Aadhaar number"
                      maxLength={12}
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Age */}
                  <div>
                    <label className="text-[13px] font-semibold">Age</label>
                    <input
                      type="number"
                      value={patient.age}
                      placeholder="Enter age"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="text-[13px] font-semibold">Gender</label>
                    <select
                      value={patient.gender}
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Mobile */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Mobile Number
                    </label>
                    <input
                      type="text"
                      value={patient.mobile}
                      placeholder="Enter mobile number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Hospitalization Details
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* IP Number */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      IP Number
                    </label>
                    <input
                      type="text"
                      value={patient.ipNumber}
                      placeholder="Enter IP number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Admission Date */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Admission Date
                    </label>
                    <input
                      type="date"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Expected Discharge */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Expected Discharge
                    </label>
                    <input
                      type="date"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Treating Doctor */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Treating Doctor
                    </label>
                    <input
                      type="text"
                      placeholder="Enter doctor name"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Department */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Department
                    </label>
                    <input
                      type="text"
                      placeholder="Enter department"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Ward / Room Number */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Ward / Room No
                    </label>
                    <input
                      type="text"
                      placeholder="Enter ward or room number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Clinical Details
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* ICD Code */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      ICD Code
                    </label>
                    <input
                      type="text"
                      placeholder="Enter ICD code"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Procedure */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Procedure
                    </label>
                    <input
                      type="text"
                      placeholder="Enter procedure"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Surgery Date */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Surgery Date
                    </label>
                    <input
                      type="date"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Diagnosis */}
                  <div className="col-span-3">
                    <label className="text-[13px] font-semibold">
                      Diagnosis
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Enter diagnosis details..."
                      className="w-full border border-[#e5e7eb] rounded-md mt-2 p-4 text-[13px] outline-none resize-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Claim Amount Details
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* Total Bill Amount */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Total Bill Amount
                    </label>
                    <input
                      type="text"
                      placeholder="Enter total bill amount"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Room Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Room Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter room charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Pharmacy Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Pharmacy Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter pharmacy charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Lab Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Lab Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter lab charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Radiology Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Radiology Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter radiology charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Procedure Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Procedure Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter procedure charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Doctor Consultation Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Doctor Consultation Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter consultation charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Consumables Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Consumables Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter consumables charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Other Charges */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Other Charges
                    </label>
                    <input
                      type="text"
                      placeholder="Enter other charges"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Insurance Information
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* Insurance Company */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Insurance Company Name
                    </label>

                    <select className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6] bg-white">
                      <option value="">Select Insurance Company</option>
                      <option value="star-health">Star Health</option>
                      <option value="icici-lombard">ICICI Lombard</option>
                      <option value="hdfc-ergo">HDFC ERGO</option>
                      <option value="bajaj-allianz">Bajaj Allianz</option>
                      <option value="care-health">Care Health</option>
                      <option value="niva-bupa">Niva Bupa</option>
                      <option value="reliance-general">Reliance General</option>
                      <option value="tata-aig">Tata AIG</option>
                    </select>
                  </div>

                  {/* TPA */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      TPA Name
                    </label>

                    <select className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6] bg-white">
                      <option value="">Select TPA</option>
                      <option value="medi-assist">Medi Assist</option>
                      <option value="paramount">
                        Paramount Health Services
                      </option>
                      <option value="vidal">Vidal Health TPA</option>
                      <option value="fhpl">FHPL</option>
                      <option value="raksha">Raksha TPA</option>
                      <option value="health-india">Health India TPA</option>
                      <option value="medsave">Medsave TPA</option>
                      <option value="heritage">Heritage Health TPA</option>
                    </select>
                  </div>

                  {/* Policy Number */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Policy Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter policy number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Policy Holder */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Policy Holder Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter policy holder name"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                  <div>
                    <label className="text-[13px] font-semibold">
                      Insurance Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter insurance card number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                  {/* Sum Insured */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Sum Insured
                    </label>
                    <input
                      type="text"
                      placeholder="Enter insured amount"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>

              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Claim Details
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {/* Claim Type */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Claim Type
                    </label>
                    <select className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]">
                      <option>Select Claim Type</option>
                      <option>Cashless</option>
                      <option>Reimbursement</option>
                    </select>
                  </div>

                  {/* Claim Amount */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Claim Amount
                    </label>
                    <input
                      type="text"
                      placeholder="Enter claim amount"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Pre-Auth Number */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Pre-Auth Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter pre-auth number"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Claim Status */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Claim Status
                    </label>

                    <div className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 flex items-center bg-slate-50 text-[13px] text-slate-700">
                      Draft
                    </div>
                  </div>

                  {/* Estimated Cost */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Estimated Cost
                    </label>
                    <input
                      type="text"
                      placeholder="Enter estimated cost"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>

                  {/* Requested Amount */}
                  <div>
                    <label className="text-[13px] font-semibold">
                      Requested Amount
                    </label>
                    <input
                      type="text"
                      placeholder="Enter requested amount"
                      className="w-full h-9 border border-[#e5e7eb] rounded-md mt-2 px-4 text-[13px] outline-none focus:border-[#5b5bd6]"
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 border border-[#e5e7eb] rounded-2xl p-5 mt-3">
                <h3 className="text-[15px] font-bold text-[#111827] mb-4">
                  Documents Upload
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Insurance Card Copy
                  </label>
                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Policy Copy
                  </label>
                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Aadhaar Card Copy
                  </label>

                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Admission Note
                  </label>

                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Investigation Reports
                  </label>

                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Final Hospital Bill
                  </label>

                  <label className="flex items-center gap-2 text-[13px] text-slate-700">
                    <input type="checkbox" />
                    Discharge Summary
                  </label>
                </div>

                <div className="border border-dashed border-slate-300 rounded-md p-5 bg-slate-50">
                  <label className="block text-[13px] font-semibold text-slate-700 mb-2">
                    Upload Documents
                  </label>

                  <input
                    type="file"
                    multiple
                    className="w-full text-[13px] outline-none"
                  />

                  <p className="text-xs text-slate-500 mt-3">
                    Upload Insurance Card, Aadhaar, Bills, Reports, Discharge
                    Summary and supporting documents.
                  </p>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="px-6 py-5 border-t border-[#edf1f7] flex justify-end gap-3 shrink-0">
              <button
                onClick={() => setOpenClaimModal(false)}
                className="h-8 px-5 rounded-md border border-[#e5e7eb] text-[#374151] text-[13px] font-semibold"
              >
                Cancel
              </button>

              <button className="h-8 px-6 rounded-md bg-[#5b5bd6] text-white text-[13px] font-semibold hover:bg-[#4a48b0]">
                Submit Claim
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </Layout>
  );
}

export default IPDetails;
