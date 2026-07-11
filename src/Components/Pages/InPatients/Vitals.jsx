import { useState } from "react";
import { FaHeartbeat, FaWeight } from "react-icons/fa";
import { GiLungs } from "react-icons/gi";
import { MdOutlineHeight } from "react-icons/md";
import {
  IoTrendingUp,
  IoWaterOutline,
  IoClose,
} from "react-icons/io5";
import { TbTemperature, TbScale } from "react-icons/tb";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const vitals = [
  {
    title: "BP",
    value: "120/80",
    unit: "mmHg",
    icon: <FaHeartbeat className="text-red-500 text-md" />,
  },
  {
    title: "Pulse",
    value: "78",
    unit: "bpm",
    icon: <FaHeartbeat className="text-red-500 text-md" />,
  },
  {
    title: "RR",
    value: "18",
    unit: "/min",
    icon: <GiLungs className="text-violet-500 text-md" />,
  },
  {
    title: "SpO₂",
    value: "98",
    unit: "%",
    icon: <IoWaterOutline className="text-blue-500 text-md" />,
  },
  {
    title: "Temperature",
    value: "98.6",
    unit: "°F",
    icon: <TbTemperature className="text-orange-500 text-md" />,
  },
  {
    title: "Weight",
    value: "72",
    unit: "kg",
    icon: <FaWeight className="text-green-500 text-md" />,
  },
  {
    title: "Height",
    value: "172",
    unit: "cm",
    icon: <MdOutlineHeight className="text-blue-500 text-md" />,
  },
  {
    title: "BMI",
    value: "24.3",
    unit: "kg/m²",
    icon: <TbScale className="text-purple-500 text-md" />,
  },
];

const trendData = [
  { day: "Mon", value: 118 },
  { day: "Tue", value: 120 },
  { day: "Wed", value: 122 },
  { day: "Thu", value: 121 },
  { day: "Fri", value: 119 },
  { day: "Sat", value: 120 },
  { day: "Sun", value: 120 },
];

const vitalsHistory = [
  {
    date: "01 Jul 2026, 10:15 AM",
    bp: "120/80",
    pulse: 78,
    rr: 18,
    spo2: 98,
    temp: 98.6,
    weight: 72,
    height: 172,
    bmi: 24.3,
    addedBy: "Nurse Priya",
  },
  {
    date: "01 Jul 2026, 06:00 AM",
    bp: "118/78",
    pulse: 76,
    rr: 20,
    spo2: 97,
    temp: 98.4,
    weight: 72,
    height: 172,
    bmi: 24.3,
    addedBy: "Nurse Kavya",
  },
  {
    date: "30 Jun 2026, 10:00 PM",
    bp: "122/82",
    pulse: 80,
    rr: 19,
    spo2: 97,
    temp: 99.1,
    weight: 72,
    height: 172,
    bmi: 24.3,
    addedBy: "Nurse Priya",
  },
  {
    date: "30 Jun 2026, 02:00 PM",
    bp: "124/84",
    pulse: 82,
    rr: 20,
    spo2: 96,
    temp: 99.3,
    weight: 72,
    height: 172,
    bmi: 24.3,
    addedBy: "Nurse Revathi",
  },
];

export default function Vitals() {
  const [selectedVital, setSelectedVital] = useState(null);

  const openTrend = (item) => {
    setSelectedVital(item);
  };

  return (
    <>
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}
        <div className="border-b border-gray-200 px-5 py-3">
          <h2 className="text-sm font-semibold text-[#3b3f97]">
            Current Vitals (Latest)
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-4 lg:grid-cols-8">
          {vitals.map((item) => (
            <div
              key={item.title}
              className="relative flex h-[175px] flex-col rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Trend Button */}
              <button
                onClick={() => openTrend(item)}
                className="absolute right-2 top-2 rounded-full bg-slate-100 p-1.5 transition hover:bg-teal-100"
              >
                <IoTrendingUp className="text-sm text-slate-600 hover:text-teal-600" />
              </button>

              {/* Icon */}
              <div className="flex justify-center">
                <div className="rounded-full bg-slate-100 p-1">
                  {item.icon}
                </div>
              </div>

              {/* Label */}
              <p className="mt-3 text-center text-xs font-semibold text-[#3b3f97]">
                {item.title}
              </p>

              {/* Value */}
              <h3 className="mt-2 text-center text-lg font-bold text-gray-900">
                {item.value}
              </h3>

              {/* Unit */}
              <p className="text-center text-xs text-gray-500">
                {item.unit}
              </p>

              {/* Status */}
              <div className="mt-auto flex justify-center pt-3">
                <span className="rounded-md bg-green-100 px-3 py-1 text-[10px] font-semibold text-green-700">
                  Normal
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-lg font-bold text-[#3b3f97] mt-3">Vitals History</p>
 <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white mt-3">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr className="text-left text-xs font-semibold text-[#3b3f97]">
            <th className="px-4 py-3">Date & Time</th>
            <th className="px-3 py-3">BP</th>
            <th className="px-3 py-3">Pulse</th>
            <th className="px-3 py-3">RR</th>
            <th className="px-3 py-3">SpO₂</th>
            <th className="px-3 py-3">Temp</th>
            <th className="px-3 py-3">Weight</th>
            <th className="px-3 py-3">Height</th>
            <th className="px-3 py-3">BMI</th>
            <th className="px-3 py-3">Added By</th>
            <th className="px-3 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {vitalsHistory.map((item, index) => (
            <tr
              key={index}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 text-xs text-[#4f46e5]">
                {item.date}
              </td>
              <td className="px-3 py-3">{item.bp}</td>
              <td className="px-3 py-3">{item.pulse}</td>
              <td className="px-3 py-3">{item.rr}</td>
              <td className="px-3 py-3">{item.spo2}</td>
              <td className="px-3 py-3">{item.temp}</td>
              <td className="px-3 py-3">{item.weight}</td>
              <td className="px-3 py-3">{item.height}</td>
              <td className="px-3 py-3">{item.bmi}</td>
              <td className="px-3 py-3">{item.addedBy}</td>

              <td className="px-3 py-3">
                <div className="flex justify-center gap-2">
                  <button className="rounded-full border p-2 text-sky-500 hover:bg-sky-50">
                    <FiEdit2 size={14} />
                  </button>

                  <button className="rounded-full border p-2 text-red-500 hover:bg-red-50">
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
      {/* Trend Modal */}
      {selectedVital && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {selectedVital.title} Trend
                </h2>

                <p className="text-sm text-gray-500">
                  Last 7 Readings
                </p>
              </div>

              <button
                onClick={() => setSelectedVital(null)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <IoClose className="text-2xl text-gray-500" />
              </button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-4 gap-4 p-6">
              <div className="rounded-xl bg-slate-50 p-4 text-center">
                <p className="text-xs text-gray-500">Latest</p>
                <h3 className="mt-1 text-lg font-bold">
                  {selectedVital.value}
                </h3>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-center">
                <p className="text-xs text-gray-500">Average</p>
                <h3 className="mt-1 text-lg font-bold">120</h3>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-center">
                <p className="text-xs text-gray-500">Maximum</p>
                <h3 className="mt-1 text-lg font-bold">122</h3>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-center">
                <p className="text-xs text-gray-500">Minimum</p>
                <h3 className="mt-1 text-lg font-bold">118</h3>
              </div>
            </div>

            {/* Graph */}
            <div className="h-[350px] px-6 pb-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="day" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#14b8a6"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </>
  );
}