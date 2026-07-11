import { useState } from "react";
import NewPatient from "./NewPatient";
import {
  FaUser,
  FaHospitalUser,
  FaShieldAlt,
  FaFileAlt,
  FaProcedures,
} from "react-icons/fa";
import ClinicalInformation from "./ClinicalInformation";
import Payment from "./Payment";
import BookingDetails from "./BookingDetails";
import Assign from "./Assign";
import Equipment from "./Equipment";
import Review from "./Review";
import Layout from "../../Layout/Layout";

// ─── Color maps ──────────────────────────────────────────────────────────────
const OT_COLORS = {
  "OT-1": { dot:"#14b8a6", bg:"#f0fdf9", border:"#99f6e4", text:"#0f766e", label:"#0d9488" },
  "OT-2": { dot:"#6366f1", bg:"#eef2ff", border:"#c7d2fe", text:"#4338ca", label:"#4f46e5" },
  "OT-3": { dot:"#a855f7", bg:"#faf5ff", border:"#e9d5ff", text:"#7e22ce", label:"#9333ea" },
  "OT-4": { dot:"#f97316", bg:"#fff7ed", border:"#fed7aa", text:"#c2410c", label:"#ea580c" },
  "OT-5": { dot:"#ef4444", bg:"#fef2f2", border:"#fecaca", text:"#b91c1c", label:"#dc2626" },
};
const STATUS_COLORS = {
  "Scheduled":  { bg:"#eff6ff", text:"#1d4ed8", border:"#bfdbfe" },
  "In Progress":{ bg:"#fff7ed", text:"#c2410c",  border:"#fed7aa" },
  "Completed":  { bg:"#f0fdf4", text:"#15803d",  border:"#bbf7d0" },
  "Emergency":  { bg:"#fef2f2", text:"#b91c1c",  border:"#fecaca" },
  "Cancelled":  { bg:"#f9fafb", text:"#6b7280",  border:"#e5e7eb" },
};

// ─── Dashboard stat data ─────────────────────────────────────────────────────
const STATS = [
  { bg:"#e6faf7", icon:<svg width="26" height="26" fill="none" stroke="#0d9488" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a4 4 0 018 0v2"/><path d="M9 13h6M12 11v4" strokeLinecap="round"/></svg>, label:"Available OT Rooms", value:"4", sub:"Out of 8", valColor:"#0d9488" },
  { bg:"#eef2ff", icon:<svg width="26" height="26" fill="none" stroke="#6366f1" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18M8 2v4M16 2v4M8 15h4M8 19h6" strokeLinecap="round"/></svg>, label:"Scheduled Surgeries", value:"12", sub:"Today", valColor:"#4f46e5" },
  { bg:"#fff7ed", icon:<svg width="26" height="26" fill="none" stroke="#f97316" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round"/><path d="M19 11l2.5 2.5L19 16" strokeLinecap="round" strokeLinejoin="round"/></svg>, label:"In Surgery", value:"3", sub:"Right Now", valColor:"#ea580c" },
  { bg:"#f3f0ff", icon:<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#7c3aed"/><path d="M8 12l3 3 5-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, label:"Completed Today", value:"8", sub:"Surgeries", valColor:"#7c3aed" },
  { bg:"#fff1f2", icon:<svg width="26" height="26" fill="none" stroke="#f43f5e" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 3l1.5 5h5l-4 3 1.5 5L12 13l-4 3 1.5-5-4-3h5z" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 4L6 2M16 4l2-2M4 10H2M22 10h-2" strokeLinecap="round"/></svg>, label:"Emergency Cases", value:"1", sub:"High Priority", valColor:"#e11d48" },
];

const ROWS = [
  { room:"OT-1", rCls:"bg-green-100 text-green-800", patient:"Ramesh Kumar", phone:"9988776655", surgery:"Appendectomy", surgeon:"Dr. Sharma", date:"24 May 2026", from:"09:00 AM", to:"11:00 AM", dur:"2 hrs", status:"In Surgery", sCls:"bg-blue-50 text-blue-700", id:"OTB-10231" },
  { room:"OT-2", rCls:"bg-blue-100 text-blue-800", patient:"Suresh Babu", phone:"9123456780", surgery:"Gallbladder Surgery", surgeon:"Dr. Kumar", date:"24 May 2026", from:"11:00 AM", to:"12:30 PM", dur:"1.5 hrs", status:"Scheduled", sCls:"bg-orange-50 text-orange-600", id:"OTB-10232" },
  { room:"OT-3", rCls:"bg-purple-100 text-purple-800", patient:"Anitha Devi", phone:"9876541122", surgery:"Cardiac Procedure", surgeon:"Dr. Rao", date:"24 May 2026", from:"01:00 PM", to:"05:00 PM", dur:"4 hrs", status:"In Surgery", sCls:"bg-blue-50 text-blue-700", id:"OTB-10233" },
  { room:"OT-4", rCls:"bg-red-100 text-red-700", patient:"Karthik Raja", phone:"9001122334", surgery:"Emergency Trauma", surgeon:"Dr. Patel", date:"24 May 2026", from:"02:30 PM", to:"05:30 PM", dur:"3 hrs", status:"Emergency", sCls:"bg-red-50 text-red-600", id:"OTB-10234" },
  { room:"OT-1", rCls:"bg-green-100 text-green-800", patient:"Meena Lakshmi", phone:"9898989898", surgery:"Knee Replacement", surgeon:"Dr. Sharma", date:"24 May 2026", from:"06:00 PM", to:"08:30 PM", dur:"2.5 hrs", status:"Scheduled", sCls:"bg-orange-50 text-orange-600", id:"OTB-10235" },
];

// ─── Calendar data ────────────────────────────────────────────────────────────
const MONTH_EVENTS = {
  "27-Apr":[ {ot:"OT-1",time:"09:00 AM",label:"Appendectomy"},{ot:"OT-3",time:"01:00 PM",label:"Hernia Repair"} ],
  "28-Apr":[ {ot:"OT-2",time:"10:00 AM",label:"Gall Bladder Stone"} ],
  "29-Apr":[ {ot:"OT-4",time:"11:00 AM",label:"Knee Replacement"} ],
  "30-Apr":[ {ot:"OT-1",time:"09:30 AM",label:"C-Section"},{ot:"OT-3",time:"02:30 PM",label:"Tonsillectomy"} ],
  "1-May": [ {ot:"OT-2",time:"10:00 AM",label:"Laparoscopic Cholecystectomy"} ],
  "4-May": [ {ot:"OT-1",time:"09:00 AM",label:"Appendectomy"},{ot:"OT-4",time:"04:00 PM",label:"Varicose Vein"} ],
  "5-May": [ {ot:"OT-2",time:"10:30 AM",label:"Hysterectomy"} ],
  "6-May": [ {ot:"OT-3",time:"09:00 AM",label:"Ureteroscopy"},{ot:"OT-1",time:"01:00 PM",label:"C-Section"} ],
  "7-May": [ {ot:"OT-4",time:"11:00 AM",label:"Spine Surgery",emg:true} ],
  "8-May": [ {ot:"OT-2",time:"09:30 AM",label:"Hernia Repair"} ],
  "9-May": [ {ot:"OT-5",time:"08:00 AM",label:"Emergency Case",emg:true} ],
  "11-May":[ {ot:"OT-3",time:"09:00 AM",label:"Mastectomy"},{ot:"OT-2",time:"02:00 PM",label:"Gall Bladder Stone"} ],
  "12-May":[ {ot:"OT-1",time:"10:00 AM",label:"Appendectomy"} ],
  "13-May":[ {ot:"OT-4",time:"11:00 AM",label:"Knee Replacement"} ],
  "14-May":[ {ot:"OT-2",time:"09:00 AM",label:"Laparoscopic Cholecystectomy"},{ot:"OT-1",time:"03:00 PM",label:"C-Section"} ],
  "15-May":[ {ot:"OT-3",time:"10:30 AM",label:"Tonsillectomy"} ],
  "18-May":[ {ot:"OT-1",time:"09:00 AM",label:"Appendectomy"} ],
  "19-May":[ {ot:"OT-2",time:"11:00 AM",label:"Hernia Repair"} ],
  "20-May":[ {ot:"OT-4",time:"10:00 AM",label:"Ureteroscopy"},{ot:"OT-4",time:"02:00 PM",label:"Spine Surgery"} ],
  "21-May":[ {ot:"OT-1",time:"09:30 AM",label:"C-Section"} ],
  "22-May":[ {ot:"OT-2",time:"11:30 AM",label:"Gall Bladder Stone"} ],
  "24-May":[ {ot:"OT-1",time:"09:00 AM",label:"Appendectomy"},{ot:"OT-4",time:"12:00 PM",label:"Knee Replacement"} ],
  "25-May":[ {ot:"OT-3",time:"10:00 AM",label:"Hysterectomy"} ],
  "26-May":[ {ot:"OT-2",time:"09:30 AM",label:"Hernia Repair"},{ot:"OT-1",time:"02:00 PM",label:"C-Section"} ],
  "28-May":[ {ot:"OT-4",time:"11:00 AM",label:"Varicose Vein"} ],
  "29-May":[ {ot:"OT-2",time:"09:00 AM",label:"Laparoscopic Cholecystectomy"} ],
};

const SIDEBAR_EVENTS = [
  { time:"09:00 AM - 10:30 AM", ot:"OT-1", surgery:"Appendectomy", doctor:"Dr. Sharma", patient:"Ramesh Kumar", status:"In Progress" },
  { time:"12:00 PM - 02:30 PM", ot:"OT-4", surgery:"Knee Replacement", doctor:"Dr. Rahman", patient:"Meena Lakshmi", status:"Scheduled" },
  { time:"03:00 PM - 04:00 PM", ot:"OT-3", surgery:"Tonsillectomy", doctor:"Dr. Monica", patient:"Anitha Devi", status:"Scheduled" },
];

const WEEK_COLS = [
  { day:"Mon", date:"18 May", events:[
    { ot:"OT-1", s:9, e:10.5, label:"Appendectomy", doc:"Dr. Sharma", ts:"09:00 AM - 10:30 AM" },
    { ot:"OT-4", s:12, e:14.5, label:"Knee Replacement", doc:"Dr. Rahman", ts:"12:00 PM - 02:30 PM" },
    { ot:"OT-3", s:15, e:17, label:"Mastectomy", doc:"Dr. Anita", ts:"03:00 PM - 05:00 PM" },
  ]},
  { day:"Tue", date:"19 May", events:[
    { ot:"OT-2", s:10, e:11.5, label:"Hernia Repair", doc:"Dr. Rahul", ts:"10:00 AM - 11:30 AM" },
    { ot:"OT-1", s:11, e:12.5, label:"Varicose Vein", doc:"Dr. Lakshmi", ts:"11:00 AM - 12:30 PM" },
    { ot:"OT-2", s:14, e:16, label:"Gall Bladder Stone", doc:"Dr. Shah", ts:"02:00 PM - 04:00 PM" },
  ]},
  { day:"Wed", date:"20 May", events:[
    { ot:"OT-3", s:10, e:11.5, label:"Ureteroscopy", doc:"Dr. Monica", ts:"10:00 AM - 11:30 AM" },
    { ot:"OT-1", s:13, e:15, label:"C-Section", doc:"Dr. Priya", ts:"01:00 PM - 03:00 PM" },
    { ot:"OT-2", s:15, e:16.5, label:"Hernia Repair", doc:"Dr. Rahul", ts:"03:00 PM - 04:30 PM" },
  ]},
  { day:"Thu", date:"21 May", events:[
    { ot:"OT-4", s:9.5, e:11, label:"Spine Surgery", doc:"Dr. Vivek", ts:"09:30 AM - 11:00 AM" },
    { ot:"OT-3", s:12, e:14, label:"Tonsillectomy", doc:"Dr. Monica", ts:"12:00 PM - 02:00 PM" },
    { ot:"OT-4", s:17, e:19, label:"Spine Surgery", doc:"Dr. Vivek", ts:"05:00 PM - 07:00 PM" },
  ]},
  { day:"Fri", date:"22 May", events:[
    { ot:"OT-2", s:10, e:11.5, label:"Laparoscopic Cholecystectomy", doc:"Dr. Sharma", ts:"10:00 AM - 11:30 AM" },
    { ot:"OT-4", s:14.5, e:16.5, label:"Varicose Vein", doc:"Dr. Lakshmi", ts:"02:30 PM - 04:30 PM" },
    { ot:"OT-1", s:15, e:17.5, label:"Appendectomy", doc:"Dr. Sharma", ts:"03:00 PM - 05:30 PM" },
  ]},
  { day:"Sat", date:"23 May", events:[
    { ot:"OT-1", s:9, e:10.5, label:"C-Section", doc:"Dr. Priya", ts:"09:00 AM - 10:30 AM" },
    { ot:"OT-3", s:12, e:14, label:"Ureteroscopy", doc:"Dr. Monica", ts:"12:00 PM - 02:00 PM" },
  ]},
  { day:"Sun", date:"24 May", events:[] },
];

const DAY_COLS = [
  { ot:"OT-1", sub:"General OT", events:[
    { s:9,  e:10.5, label:"Appendectomy", doc:"Dr. Sharma", pat:"Ramesh Kumar", status:"In Progress", ts:"09:00 AM - 10:30 AM" },
    { s:11, e:12.5, label:"Varicose Vein Surgery", doc:"Dr. Lakshmi", pat:"Meena Lakshmi", status:"In Progress", ts:"11:00 AM - 12:30 PM" },
    { s:14, e:15.5, label:"C-Section", doc:"Dr. Priya", pat:"Swetha Reddy", status:"In Progress", ts:"02:00 PM - 03:30 PM" },
    { s:17, e:18.5, label:"Hernia Repair", doc:"Dr. Shah", pat:"Suresh Babu", status:"Scheduled", ts:"05:00 PM - 06:30 PM" },
  ]},
  { ot:"OT-2", sub:"Modular OT", events:[
    { s:10, e:11.5, label:"Laparoscopic Cholecystectomy", doc:"Dr. Sharma", pat:"Anitha Devi", status:"In Progress", ts:"10:00 AM - 11:30 AM" },
    { s:13, e:14.5, label:"Gall Bladder Stone", doc:"Dr. Rahul", pat:"Karthik Raj", status:"Scheduled", ts:"01:00 PM - 02:30 PM" },
    { s:16, e:17.5, label:"Tonsillectomy", doc:"Dr. Monica", pat:"Anita Devi", status:"Scheduled", ts:"04:00 PM - 05:30 PM" },
    { s:19, e:20.5, label:"Hysterectomy", doc:"Dr. Rahul", pat:"Priya Natarajan", status:"Scheduled", ts:"07:00 PM - 08:30 PM" },
  ]},
  { ot:"OT-3", sub:"Neuro OT", events:[
    { s:9.5, e:11, label:"Spine Surgery", doc:"Dr. Vivek", pat:"Raghav Menon", status:"In Progress", ts:"09:30 AM - 11:00 AM" },
    { s:12,  e:13.5, label:"Brain Tumor Surgery", doc:"Dr. Arun", pat:"Sandeep Kumar", status:"Scheduled", ts:"12:00 PM - 01:30 PM" },
    { s:15,  e:16.5, label:"Ureteroscopy", doc:"Dr. Monica", pat:"Deepak Kumar", status:"In Progress", ts:"03:00 PM - 04:30 PM" },
  ]},
  { ot:"OT-4", sub:"Ortho OT", events:[
    { s:8,    e:9.5,  label:"Knee Replacement", doc:"Dr. Rahman", pat:"Karthik Raj", status:"In Progress", ts:"08:00 AM - 09:30 AM" },
    { s:11.5, e:13,   label:"Hip Replacement", doc:"Dr. Rahman", pat:"Suresh Babu", status:"Scheduled", ts:"11:30 AM - 01:00 PM" },
    { s:14.5, e:16,   label:"Fracture Fixation", doc:"Dr. Vikram", pat:"Gopi Krishna", status:"Scheduled", ts:"02:30 PM - 04:00 PM" },
    { s:18,   e:19.5, label:"Arthroscopy", doc:"Dr. Vikram", pat:"Manoj Kumar", status:"Scheduled", ts:"06:00 PM - 07:30 PM" },
  ]},
  { ot:"OT-5", sub:"Cardiac OT", events:[
    { s:9,  e:10, label:"Emergency Case", doc:"Dr. Priya",  pat:"Unknown", status:"Emergency", ts:"09:00 AM - 10:00 AM" },
    { s:12, e:13, label:"Emergency Case", doc:"Dr. Monica", pat:"Unknown", status:"Emergency", ts:"12:00 PM - 01:00 PM" },
    { s:16, e:17, label:"Emergency Case", doc:"Dr. Sharma", pat:"Unknown", status:"Emergency", ts:"04:00 PM - 05:00 PM" },
  ]},
];

const TIME_SLOTS  = [7,8,9,10,11,12,13,14,15,16,17,18,19,20];
const TIME_LABELS = ["07:00 AM","08:00 AM","09:00 AM","10:00 AM","11:00 AM","12:00 PM","01:00 PM","02:00 PM","03:00 PM","04:00 PM","05:00 PM","06:00 PM","07:00 PM","08:00 PM"];
const HOUR_H = 60;

// ─── Shared helpers ───────────────────────────────────────────────────────────
const ChevDown = () => <svg width="12" height="12" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>;

function LegendBar({ items }) {
  return (
    <div className="flex gap-4 flex-wrap px-4 py-3 border-t border-gray-100">
      {items.map(({ dot, label }) => (
        <span key={label} className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background:dot }} />
          {label}
        </span>
      ))}
    </div>
  );
}

const OT_LEGEND = [
  { dot:"#14b8a6", label:"OT-1" }, { dot:"#6366f1", label:"OT-2" },
  { dot:"#a855f7", label:"OT-3" }, { dot:"#f97316", label:"OT-4" },
  { dot:"#ef4444", label:"OT-5 (Emergency)" },
  { dot:"#bfdbfe", label:"Scheduled" }, { dot:"#f97316", label:"In Progress" },
  { dot:"#34d399", label:"Completed" }, { dot:"#f87171", label:"Cancelled" },
];

// ─── Calendar NavBar ──────────────────────────────────────────────────────────
function CalNavBar({ calView, setCalView }) {
  const title = calView==="Month" ? "24 May 2026" : calView==="Week" ? "18 May – 24 May 2026" : "24 May 2026, Saturday";
  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-white rounded-lg">
      <button className="flex items-center justify-center w-7 h-7 border border-gray-200 rounded-lg bg-white hover:bg-gray-50">
        <svg width="12" height="12" fill="none" stroke="#374151" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" strokeLinecap="round"/></svg>
      </button>
      <button className="flex items-center justify-center w-7 h-7 border border-gray-200 rounded-lg bg-white hover:bg-gray-50">
        <svg width="12" height="12" fill="none" stroke="#374151" strokeWidth="2" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" strokeLinecap="round"/></svg>
      </button>
      <button className="flex items-center px-3 py-1.5 border border-gray-200 rounded-lg bg-white text-xs font-medium text-gray-700 hover:bg-gray-50">Today</button>
      <span className="flex-1 text-center text-[15px] font-semibold text-gray-900 flex items-center justify-center gap-1.5">
        {title}
        <svg width="13" height="13" fill="none" stroke="#6b7280" strokeWidth="2" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" strokeLinecap="round"/></svg>
      </span>
      <div className="flex border border-gray-200 rounded-lg overflow-hidden">
        {["Day","Week","Month"].map((v,i) => (
          <button key={v} onClick={() => setCalView(v)}
            className={`px-3.5 py-1.5 text-xs font-medium border-0 cursor-pointer ${calView===v ? "bg-teal-600 text-white" : "bg-white text-gray-500 hover:bg-gray-50"} ${i<2 ? "border-r border-gray-200" : ""}`}>
            {v}
          </button>
        ))}
      </div>

    </div>
  );
}

// ─── MONTH VIEW ───────────────────────────────────────────────────────────────
const WEEKS = [
  [{d:26,m:"Apr"},{d:27,m:"Apr"},{d:28,m:"Apr"},{d:29,m:"Apr"},{d:30,m:"Apr"},{d:1,m:"May"},{d:2,m:"May"}],
  [{d:3,m:"May"},{d:4,m:"May"},{d:5,m:"May"},{d:6,m:"May"},{d:7,m:"May"},{d:8,m:"May"},{d:9,m:"May"}],
  [{d:10,m:"May"},{d:11,m:"May"},{d:12,m:"May"},{d:13,m:"May"},{d:14,m:"May"},{d:15,m:"May"},{d:16,m:"May"}],
  [{d:17,m:"May"},{d:18,m:"May"},{d:19,m:"May"},{d:20,m:"May"},{d:21,m:"May"},{d:22,m:"May"},{d:23,m:"May"}],
  [{d:24,m:"May"},{d:25,m:"May"},{d:26,m:"May"},{d:27,m:"May"},{d:28,m:"May"},{d:29,m:"May"},{d:30,m:"May"}],
  [{d:31,m:"May"},{d:1,m:"Jun"},{d:2,m:"Jun"},{d:3,m:"Jun"},{d:4,m:"Jun"},{d:5,m:"Jun"},{d:6,m:"Jun"}],
];

function MonthView() {
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Grid */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-100">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>(
            <div key={d} className="py-2 text-center text-[10.5px] font-semibold text-gray-500 uppercase tracking-wide">{d}</div>
          ))}
        </div>
        <div className="flex-1 overflow-auto">
          {WEEKS.map((week,wi)=>(
            <div key={wi} className="grid grid-cols-7 border-b border-gray-100" style={{minHeight:90}}>
              {week.map((cell,di)=>{
                const key = `${cell.d}-${cell.m}`;
                const evs = MONTH_EVENTS[key] || [];
                const today = cell.d===24 && cell.m==="May";
                const inMonth = cell.m==="May";
                return (
                  <div key={di} className={`border-r border-gray-100 last:border-r-0 p-1.5 ${today?"bg-teal-50":""}`} style={{minHeight:90}}>
                    <div className="flex justify-center mb-1">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${today?"bg-teal-600 text-white":inMonth?"text-gray-800":"text-gray-300"}`}>
                        {cell.d}
                      </span>
                    </div>
                    {evs.slice(0,2).map((ev,ei)=>{
                      const c = OT_COLORS[ev.ot] || OT_COLORS["OT-1"];
                      return (
                        <div key={ei} className="rounded mb-0.5 px-1 py-0.5 overflow-hidden" style={{background:ev.emg?"#fef2f2":c.bg, border:`1px solid ${ev.emg?"#fecaca":c.border}`}}>
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] font-semibold" style={{color:ev.emg?"#dc2626":c.label}}>{ev.time}</span>
                            <span className="text-[8px] font-bold rounded px-0.5" style={{color:ev.emg?"#dc2626":c.label,background:ev.emg?"#fee2e2":c.border}}>{ev.ot}</span>
                          </div>
                          <div className="text-[10px] font-medium truncate" style={{color:ev.emg?"#b91c1c":c.text}}>{ev.label}</div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <LegendBar items={OT_LEGEND} />
      </div>
    </div>
  );
}

// ─── WEEK VIEW ────────────────────────────────────────────────────────────────
function WeekView() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-1 overflow-auto">
        <div style={{display:"grid", gridTemplateColumns:"72px repeat(7,1fr)", minWidth:800}}>
          <div className="border-b border-gray-100 px-2 py-2 text-[10.5px] font-semibold text-gray-500 uppercase">Time</div>
          {WEEK_COLS.map((col,ci)=>(
            <div key={ci} className="border-b border-l border-gray-100 py-2 text-center">
              <div className="text-[12px] font-bold text-gray-900">{col.day}</div>
              <div className="text-[10px] text-gray-500">{col.date}</div>
            </div>
          ))}
          {TIME_SLOTS.map((hr,hi)=>(
            <>
              <div key={`t${hi}`} className="px-2 border-b border-gray-50 flex items-start pt-1" style={{height:HOUR_H}}>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">{TIME_LABELS[hi]}</span>
              </div>
              {WEEK_COLS.map((col,ci)=>{
                const slot = col.events.filter(e=>Math.floor(e.s)===hr);
                return (
                  <div key={`c${ci}r${hi}`} className="border-l border-b border-gray-100 border-gray-50 relative" style={{height:HOUR_H, borderBottomColor:"#f9fafb"}}>
                    {slot.map((ev,ei)=>{
                      const c = OT_COLORS[ev.ot];
                      const top = (ev.s-hr)*HOUR_H;
                      const h = (ev.e-ev.s)*HOUR_H;
                      return (
                        <div key={ei} className="absolute left-0.5 right-0.5 rounded-md px-1.5 py-1 overflow-hidden z-10" style={{top, height:h-2, background:c.bg, border:`1px solid ${c.border}`}}>
                          <div className="text-[9px] font-semibold" style={{color:c.label}}>{ev.ts}</div>
                          <div className="text-[10px] font-bold" style={{color:c.text}}>{ev.ot}</div>
                          <div className="text-[10px] font-semibold text-gray-800 leading-tight truncate">{ev.label}</div>
                          <div className="text-[9.5px] text-gray-500">{ev.doc}</div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>
      <LegendBar items={OT_LEGEND} />
    </div>
  );
}

// ─── DAY VIEW ─────────────────────────────────────────────────────────────────
function DayView() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-1 overflow-auto">
        <div style={{display:"grid", gridTemplateColumns:"72px repeat(5,1fr)", minWidth:900}}>
          <div className="border-b border-gray-100 p-2">
            <select className="text-[10.5px] border border-gray-200 rounded-md px-1.5 py-1 text-gray-700 bg-white outline-none w-full">
              <option>All OT Rooms</option>
            </select>
          </div>
          {DAY_COLS.map((col,ci)=>{
            const c = OT_COLORS[col.ot];
            return (
              <div key={ci} className="border-b border-l border-gray-100 py-2 px-3 text-center">
                <div className="text-[13px] font-bold" style={{color:c.label}}>{col.ot}</div>
                <div className="text-[10px] text-gray-500">{col.sub}</div>
              </div>
            );
          })}
          {TIME_SLOTS.map((hr,hi)=>(
            <>
              <div key={`t${hi}`} className="px-2 border-b flex items-start pt-1" style={{height:HOUR_H, borderColor:"#f9fafb"}}>
                <span className="text-[10px] text-gray-400 whitespace-nowrap">{TIME_LABELS[hi]}</span>
              </div>
              {DAY_COLS.map((col,ci)=>{
                const c = OT_COLORS[col.ot];
                const slot = col.events.filter(e=>Math.floor(e.s)===hr);
                return (
                  <div key={`c${ci}r${hi}`} className="border-l border-b relative" style={{height:HOUR_H, borderColor:"#f3f4f6", borderBottomColor:"#f9fafb"}}>
                    {slot.map((ev,ei)=>{
                      const top=(ev.s-hr)*HOUR_H;
                      const h=(ev.e-ev.s)*HOUR_H;
                      const sc=STATUS_COLORS[ev.status];
                      const isEmg=ev.status==="Emergency";
                      return (
                        <div key={ei} className="absolute left-0.5 right-0.5 rounded-md px-1.5 py-1 overflow-hidden z-10" style={{top, height:h-2, background:isEmg?"#fff5f5":c.bg, border:`1px solid ${isEmg?"#fecaca":c.border}`}}>
                          <div className="text-[8.5px] font-semibold" style={{color:isEmg?"#dc2626":c.label}}>{ev.ts}</div>
                          <div className="text-[10px] font-bold leading-tight" style={{color:isEmg?"#b91c1c":c.text}}>{ev.label}</div>
                          <div className="text-[9px] text-gray-500">{ev.doc}</div>
                          <div className="text-[9px] text-gray-500">{ev.pat}</div>
                          <span className="text-[8.5px] font-semibold px-1 py-0.5 rounded mt-0.5 inline-block" style={{background:sc.bg,color:sc.text,border:`1px solid ${sc.border}`}}>{ev.status}</span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>
      <LegendBar items={[
        {dot:"#22c55e",label:"In Progress"},{dot:"#3b82f6",label:"Scheduled"},
        {dot:"#34d399",label:"Completed"},{dot:"#ef4444",label:"Emergency"},{dot:"#d1d5db",label:"Cancelled"}
      ]} />
    </div>
  );
}

// ─── Calendar wrapper ─────────────────────────────────────────────────────────
function CalendarView({ onBack }) {
  const [calView, setCalView] = useState("Month");
  const [showViewModal, setShowViewModal] = useState(false);
  return (
    <Layout>
    <div className="flex flex-col h-screen bg-white font-sans overflow-hidden">
      <div className="flex items-center px-4 py-2 border-b border-gray-100 bg-gray-50">
        <button onClick={onBack} className="flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:underline">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" strokeLinecap="round"/></svg>
          Back to Table View
        </button>
      </div>
      <CalNavBar calView={calView} setCalView={setCalView} />
      <div className="flex flex-1 overflow-hidden">
        {calView==="Month" && <MonthView />}
        {calView==="Week" && <WeekView />}
        {calView==="Day"  && <DayView />}
      </div>
    </div>
    </Layout>
  );
}

const steps = [
  {
    id: 1,
    title: "Booking Details",
    icon: <FaUser size={14} />,
  },
  {
    id: 2,
    title: "Assign Team",
    icon: <FaHospitalUser size={14} />,
  },
  {
    id: 3,
    title: "Equipment",
    icon: <FaShieldAlt size={14} />,
  },
  {
    id: 4,
    title: "Review & Confirm",
    icon: <FaFileAlt size={14} />,
  },
];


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


// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function OTManagement() {
  const [view, setView] = useState("table");
  const [calView, setCalView] = useState("Month");
  const [page, setPage] = useState(1);
  const [openRegistrationModal, setOpenRegistrationModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showViewModal, setShowViewModal] = useState(false);

  if (view === "calendar") return <CalendarView onBack={() => setView("table")} />;

  const EyeIcon = () => <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>;
  const DotsIcon = () => <svg width="11" height="11" fill="currentColor" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>;


  const filters = [
  {
    label: "All OT Rooms",
    options: ["OT Room 1", "OT Room 2", "OT Room 3", "Emergency OT"],
  },
  {
    label: "All Status",
    options: ["Scheduled", "In Progress", "Completed", "Cancelled"],
  },
  {
    label: "All Surgeons",
    options: [
      "Dr. Arjun Kumar",
      "Dr. Priya Sharma",
      "Dr. Ravi Kumar",
      "Dr. Meena Devi",
    ],
  },
];


  return (
    <Layout>
    <div className="min-h-screen bg-white rounded-lg p-5 font-sans">
      {/* Top buttons */}
      <div className="flex justify-between items-center mb-5">
        <p className="text-xl font-sans font-semibold">OT Management</p>
      <div className="flex justify-end gap-2.5 mb-4">
        {/* <button className="flex items-center gap-1.5 px-4 py-2 border border-blue-300 rounded-lg bg-white text-sm font-medium text-gray-700 hover:bg-cyan-50"
        
        >
          <span className="text-base leading-none">+</span> New Registration
        </button> */}
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700"
        onClick={() => setOpenRegistrationModal(true)}
        >
          <span className="text-base leading-none">+</span> Book OT
        </button>
      </div>
</div>
      {/* Stat Cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {STATS.map((s,i) => (
          <div key={i} className="bg-white rounded-xl p-3.5 flex items-center gap-3 border shadow-lg border-teal-100">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:s.bg}}>{s.icon}</div>
            <div>
              <p className="text-[11px] text-gray-500 leading-snug">{s.label}</p>
              <p className="text-[22px] font-bold leading-tight" style={{color:s.valColor}}>{s.value}</p>
              <p className="text-[11px] text-gray-400">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-3.5 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35" strokeLinecap="round"/></svg>
          <input className="w-80 pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-[13px] text-gray-700 outline-none bg-white focus:ring-1 focus:ring-teal-300" placeholder="Search OT / Patient / Surgeon..." />
        </div>
  

        <div className="flex gap-3 flex-wrap">
  {filters.map((filter) => (
    <select
      key={filter.label}
      className="min-w-[160px] h-9 cursor-pointer px-3 border border-gray-200 rounded-lg bg-white text-[13px] text-gray-700 outline-none focus:border-cyan-500"
    >
      <option>{filter.label}</option>
      {filter.options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  ))}
</div>


  
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 mb-3.5">
        <button onClick={() => setView("table")} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium border transition-colors ${view==="table" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          Table View
        </button>
        <button onClick={() => setView("calendar")} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium border transition-colors ${view==="calendar" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18M8 2v4M16 2v4" strokeLinecap="round"/></svg>
          Calendar View
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
        <table className="w-full border-collapse text-[12.5px]">
          <thead>
            <tr className="border-b border-gray-100 bg-[#F1FFF9]">
              {["OT Room","Patient","Surgery","Surgeon","Date","From","To","Duration","Status","Booking ID","Action"].map(h=>(
                <th key={h} className="px-3.5 py-2.5 text-left text-[11px] font-semibold text-gray-800 uppercase tracking-wide whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r,i)=>(
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-3.5 py-3.5"><span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${r.rCls}`}>{r.room}</span></td>
                <td className="px-3.5 py-3.5"><div className="font-semibold text-gray-800 text-[13px]">{r.patient}</div><div className="text-[11px] text-gray-400">{r.phone}</div></td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.surgery}</td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.surgeon}</td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.date}</td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.from}</td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.to}</td>
                <td className="px-3.5 py-3.5 text-gray-600">{r.dur}</td>
                <td className="px-3.5 py-3.5"><span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${r.sCls}`}>{r.status}</span></td>
                <td className="px-3.5 py-3.5 font-medium text-gray-700">{r.id}</td>
                <td className="px-3.5 py-3.5">
                  <div className="flex items-center gap-1.5">
<button
  onClick={() => setShowViewModal(true)}
  className="flex items-center gap-1 px-2.5 py-1 border border-teal-200 rounded-md text-[11px] font-medium text-teal-700 bg-white hover:bg-teal-50"
>
  <EyeIcon />
  View
</button>                    {/* <button className="flex items-center gap-1 px-2.5 py-1 border border-gray-200 rounded-md text-[11px] font-medium text-gray-600 bg-white hover:bg-gray-50"><DotsIcon /> Manage</button> */}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <span className="text-[12px] text-gray-500">Showing 1 to 5 of 12 entries</span>
          <div className="flex items-center gap-1">
            <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] text-gray-500 bg-white hover:bg-gray-50">
              <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg> Previous
            </button>
            {[1,2,3].map(p=>(
              <button key={p} onClick={()=>setPage(p)} className={`w-7 h-7 rounded-lg text-[12px] font-medium ${page===p?"bg-teal-600 text-white":"border border-gray-200 text-gray-600 bg-white hover:bg-gray-50"}`}>{p}</button>
            ))}
            <button className="flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-[12px] text-gray-600 bg-white hover:bg-gray-50">
              Next <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <select className="ml-2 px-2 py-1.5 border border-gray-200 rounded-lg text-[12px] text-gray-600 bg-white outline-none">
              <option>10 / page</option><option>25 / page</option><option>50 / page</option>
            </select>
          </div>
        </div>
      </div>

{openRegistrationModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

    <div className="w-full max-w-5xl rounded-2xl bg-white shadow-xl overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between bg-[#F1FFF9] border-b px-6 py-2">
        <h2 className="text-base font-sans font-semibold text-slate-800">
          Book OT
        </h2>

        <button
          onClick={() => setOpenRegistrationModal(false)}
          className="text-gray-800 hover:text-red-500 text-2xl"
        >
          ×
        </button>
      </div>
<div className="p-5 h-[500px] overflow-y-scroll scrollHide">

  <div className="mb-5 bg-white border-b-2 p-2">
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
<div>
  <BookingDetails/>
</div>
    )}
  
  
      {currentStep === 2 && (
          <div className="h-96 overflow-y-scroll scrollHide ">
            {/* Clinical Information Component */}
            {/* <ClinicalInformation/> */}
            <Assign/>
          </div>
        )}
  
        {currentStep === 3 && (
          <div>
       {/* <Payment/> */}
       <Equipment/>
          </div>
        )}
  
        {currentStep === 4 && (
          <div>
        <Review/>
          </div>
        )}

</div>
      {/* Footer */}
<div
  className={`flex gap-3 mt- p-2 border border-t ${
    currentStep === 1 ? "justify-end" : "justify-between"
  }`}
>
  {/* Previous Button */}
  {currentStep > 1 && (
    <button
      onClick={() => setCurrentStep((prev) => prev - 1)}
      className="px-6 py-1 rounded-md border border-gray-300 hover:bg-gray-100 text-sm font-sans text-brandPrimaryColor"
    >
      Previous
    </button>
  )}

  {/* Next / Submit Button */}
  {currentStep < 4 ? (
    <button
      onClick={() => setCurrentStep((prev) => prev + 1)}
      className="px-6 py-1 rounded-md bg-cyan-600 text-white hover:bg-cyan-700 text-sm font-sans"
    >
      Next
    </button>
  ) : (
    <button className="px-6 py-1 rounded-md bg-cyan-600 text-white text-sm font-sans">
      Confirm Booking
    </button>
  )}
</div>

    </div>

  </div>
)}


{showViewModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="w-full max-w-4xl rounded-xl bg-white shadow-2xl animate-[fadeIn_.2s_ease]">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-4">
        <h2 className="text-base font-sans font-semibold text-gray-800">
          Patient Booking Details
        </h2>

        <button
          onClick={() => setShowViewModal(false)}
          className="text-gray-500 hover:text-red-500 text-xl"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4 h-[400px] overflow-y-scroll scrollHide">
          {/* ========================================================================= */}
      {/* TOP THREE CARDS ROW GRID */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Patient & Surgery Details */}
        <div className="bg-white  border p-5 rounded-xl shadow-sm space-y-4">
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
        <div className="bg-white border p-5 rounded-xl shadow-sm space-y-4">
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
        <div className="bg-white border p-5 rounded-xl shadow-sm space-y-3.5 ">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-slate-50 pb-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zM4.5 10a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
            <h3>Assigned Team</h3>
          </div>
          <div className="space-y-2 max-h-[265px] overflow-y-auto pr-0.5 scrollHide">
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
        <div className="bg-white border p-5 rounded-xl shadow-sm space-y-3">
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
        <div className="bg-white border p-5 rounded-xl shadow-sm space-y-3.5">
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

    

      </div>

   
      </div>

      {/* Footer */}
      <div className="flex justify-end gap-3 border-t px-6 py-4">
        <button
          onClick={() => setShowViewModal(false)}
          className="rounded-lg border border-gray-300 px-5 py-2 text-sm hover:bg-gray-100"
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}
    </div>
    </Layout>
  );
}