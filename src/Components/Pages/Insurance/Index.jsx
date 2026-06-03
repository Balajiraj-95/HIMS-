import React, { useState } from "react";
import {
  FaFileInvoiceDollar,
  FaShieldAlt,
  FaTimesCircle,
  FaClock,
  FaClipboardCheck,
  FaClipboardList,
} from "react-icons/fa";
import {
  FaHospital,
  FaFileInvoice,
  FaCalendarAlt,
  FaCheckCircle,
  FaUser,
  FaMoneyBillWave,
} from "react-icons/fa";

import { MdAssignmentLate } from "react-icons/md";
import { HiOutlineViewList } from "react-icons/hi";
import Layout from "../../Layout/Layout";

const Insurance = () => {
  const [selectedCard, setSelectedCard] = useState("billing");

  const [selectedInsurance, setSelectedInsurance] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cards = [
    {
      key: "billing",
      title: "Total Billing Amount",
      value: "₹ 25,80,000",
      sub: "All Billing",
      icon: <FaFileInvoiceDollar size={15} />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-500",
      text: "text-blue-600",
    },
    {
      key: "approved",
      title: "Approved Amount",
      value: "₹ 15,60,000",
      sub: "60.47% of Total",
      icon: <FaShieldAlt size={15} />,
      bg: "bg-green-50",
      iconBg: "bg-green-500",
      text: "text-green-600",
    },
    {
      key: "rejected",
      title: "Rejected Amount",
      value: "₹ 4,20,000",
      sub: "16.28% of Total",
      icon: <FaTimesCircle size={15} />,
      bg: "bg-red-50",
      iconBg: "bg-red-500",
      text: "text-red-600",
    },
    {
      key: "pending",
      title: "Pending Amount",
      value: "₹ 6,00,000",
      sub: "23.26% of Total",
      icon: <FaClock size={15} />,
      bg: "bg-orange-50",
      iconBg: "bg-orange-500",
      text: "text-orange-500",
    },
    {
      key: "approvedClaims",
      title: "Approved Claims",
      value: "125",
      sub: "Total Approved Claims",
      icon: <FaClipboardCheck size={15} />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-500",
      text: "text-slate-800",
    },
    {
      key: "rejectedClaims",
      title: "Rejected Claims",
      value: "35",
      sub: "Total Rejected Claims",
      icon: <MdAssignmentLate size={15} />,
      bg: "bg-green-50",
      iconBg: "bg-green-500",
      text: "text-slate-800",
    },
    {
      key: "pendingClaims",
      title: "Pending Claims",
      value: "48",
      sub: "Total Pending Claims",
      icon: <FaClipboardList size={15} />,
      bg: "bg-orange-50",
      iconBg: "bg-orange-500",
      text: "text-slate-800",
    },
    // {
    //   key: "all",
    //   title: "Claim Status",
    //   value: "View All",
    //   sub: "All Claim Status",
    //   icon: <HiOutlineViewList size={24} />,
    //   bg: "bg-purple-50",
    //   iconBg: "bg-purple-500",
    //   text: "text-slate-800",
    // },
  ];

  const insuranceData = [
    {
      provider: "Star Health",
      policy: "SH12345678",
      holder: "Ramesh Kumar",
      billing: "₹ 5,00,000",
      approved: "₹ 3,20,000",
      rejected: "₹ 70,000",
      pending: "₹ 1,10,000",
      status: "Partially Approved",
    },
    {
      provider: "ICICI Lombard",
      policy: "IC123456789",
      holder: "Suresh Babu",
      billing: "₹ 3,80,000",
      approved: "₹ 2,80,000",
      rejected: "₹ 50,000",
      pending: "₹ 50,000",
      status: "Partially Approved",
    },
    {
      provider: "Bajaj Allianz",
      policy: "BAJ1234567",
      holder: "Anita Sharma",
      billing: "₹ 2,75,000",
      approved: "₹ 2,05,000",
      rejected: "₹ 30,000",
      pending: "₹ 40,000",
      status: "Partially Approved",
    },
    {
      provider: "Religare",
      policy: "REL1234567",
      holder: "Vikram Singh",
      billing: "₹ 4,10,000",
      approved: "₹ 2,70,000",
      rejected: "₹ 80,000",
      pending: "₹ 60,000",
      status: "Partially Approved",
    },
    {
      provider: "HDFC ERGO",
      policy: "HDF1234567",
      holder: "Meena Devi",
      billing: "₹ 2,15,000",
      approved: "₹ 1,85,000",
      rejected: "₹ 25,000",
      pending: "₹ 5,000",
      status: "Approved",
    },

    // Approved Claims
    {
      provider: "Niva Bupa",
      policy: "NB123456",
      holder: "Kiran Kumar",
      billing: "₹ 6,00,000",
      approved: "₹ 5,50,000",
      rejected: "₹ 0",
      pending: "₹ 0",
      status: "Approved",
    },
    {
      provider: "Care Health",
      policy: "CH654321",
      holder: "Sathya Priya",
      billing: "₹ 4,50,000",
      approved: "₹ 4,20,000",
      rejected: "₹ 0",
      pending: "₹ 0",
      status: "Approved",
    },

    // Rejected Claims
    {
      provider: "Medi Assist",
      policy: "MA789456",
      holder: "Arun Kumar",
      billing: "₹ 1,80,000",
      approved: "₹ 0",
      rejected: "₹ 1,80,000",
      pending: "₹ 0",
      status: "Rejected",
    },
    {
      provider: "ManipalCigna",
      policy: "MC456789",
      holder: "Divya Shree",
      billing: "₹ 2,25,000",
      approved: "₹ 0",
      rejected: "₹ 2,25,000",
      pending: "₹ 0",
      status: "Rejected",
    },
    {
      provider: "Aditya Birla Health",
      policy: "ABH852741",
      holder: "Prakash Raj",
      billing: "₹ 3,10,000",
      approved: "₹ 0",
      rejected: "₹ 3,10,000",
      pending: "₹ 0",
      status: "Rejected",
    },

    // Pending Claims
    {
      provider: "Star Health",
      policy: "SH998877",
      holder: "Lavanya",
      billing: "₹ 3,75,000",
      approved: "₹ 0",
      rejected: "₹ 0",
      pending: "₹ 3,75,000",
      status: "Pending",
    },
    {
      provider: "ICICI Lombard",
      policy: "IC554433",
      holder: "Hari Krishnan",
      billing: "₹ 2,60,000",
      approved: "₹ 0",
      rejected: "₹ 0",
      pending: "₹ 2,60,000",
      status: "Pending",
    },
    {
      provider: "Bajaj Allianz",
      policy: "BA111222",
      holder: "Sneha Reddy",
      billing: "₹ 4,20,000",
      approved: "₹ 0",
      rejected: "₹ 0",
      pending: "₹ 4,20,000",
      status: "Pending",
    },

    // Additional Mixed Records
    {
      provider: "Reliance General",
      policy: "RG223344",
      holder: "Mohan Raj",
      billing: "₹ 5,40,000",
      approved: "₹ 3,40,000",
      rejected: "₹ 50,000",
      pending: "₹ 1,50,000",
      status: "Partially Approved",
    },
    {
      provider: "Future Generali",
      policy: "FG556677",
      holder: "Deepika",
      billing: "₹ 2,90,000",
      approved: "₹ 2,20,000",
      rejected: "₹ 20,000",
      pending: "₹ 50,000",
      status: "Partially Approved",
    },
    {
      provider: "Tata AIG",
      policy: "TA998811",
      holder: "Vignesh",
      billing: "₹ 6,75,000",
      approved: "₹ 5,25,000",
      rejected: "₹ 50,000",
      pending: "₹ 1,00,000",
      status: "Partially Approved",
    },
    {
      provider: "United India",
      policy: "UI741852",
      holder: "Sangeetha",
      billing: "₹ 3,30,000",
      approved: "₹ 3,30,000",
      rejected: "₹ 0",
      pending: "₹ 0",
      status: "Approved",
    },
    {
      provider: "Oriental Insurance",
      policy: "OI963258",
      holder: "Ravi Chandran",
      billing: "₹ 1,95,000",
      approved: "₹ 0",
      rejected: "₹ 1,95,000",
      pending: "₹ 0",
      status: "Rejected",
    },
  ];

  const filteredData = insuranceData.filter((item) => {
    switch (selectedCard) {
      case "approved":
        return Number(item.approved.replace(/[₹,\s]/g, "")) > 0;

      case "rejected":
        return Number(item.rejected.replace(/[₹,\s]/g, "")) > 0;

      case "pending":
        return Number(item.pending.replace(/[₹,\s]/g, "")) > 0;

      case "approvedClaims":
        return item.status === "Approved";

      case "rejectedClaims":
        return item.status === "Rejected";

      case "pendingClaims":
        return item.status === "Pending";

      default:
        return true;
    }
  });

  return (
    <Layout>
      <div className="p-4 bg-white min-h-screen rounded-lg">
        <p className="text-xl font-sans font-bold text-slate-800 mb-5">
          Insurance
        </p>
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {cards.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedCard(item.key)}
              className={`border rounded-xl p-2 cursor-pointer transition-all duration-200 flex items-center gap-4
  ${
    selectedCard === item.key
      ? "border-blue-500 shadow-lg scale-[1.02]"
      : "border-gray-200"
  }
  ${item.bg}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center text-white ${item.iconBg}`}
              >
                {item.icon}
              </div>

              <div>
                <p className="text-xs text-gray-500">{item.title}</p>
                <h3 className={`text-xl font-bold mt-1 ${item.text}`}>
                  {item.value}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="mt-5 border rounded-xl overflow-hidden">
          <div className="flex justify-between items-center p-2 border-b bg-white">
            <h2 className="text-base font-sans font-semibold text-slate-800">
              {cards.find((c) => c.key === selectedCard)?.title}
            </h2>

            <button className="px-2 py-1 border text-blue-600 rounded-md text-sm font-sans font-semibold">
              View All
            </button>
          </div>

          <div className="overflow-x-auto h-96 overflow-y-auto scrollWidth">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left">
                  <th className="p-3">#</th>
                  <th className="p-3">Insurance Provider</th>
                  <th className="p-3">Policy Number</th>
                  <th className="p-3">Policy Holder</th>
                  <th className="p-3">Billing Amount</th>
                  <th className="p-3">Approved Amount</th>
                  <th className="p-3">Rejected Amount</th>
                  <th className="p-3">Pending Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-t cursor-pointer hover:bg-gray-50 "
                    onClick={() => {
                      setSelectedInsurance(item);
                      setIsModalOpen(true);
                    }}
                  >
                    {" "}
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3">{item.provider}</td>
                    <td className="p-3">{item.policy}</td>
                    <td className="p-3">{item.holder}</td>
                    <td className="p-3">{item.billing}</td>
                    <td className="p-3">{item.approved}</td>
                    <td className="p-3">{item.rejected}</td>
                    <td className="p-3">{item.pending}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          item.status === "Approved"
                            ? "bg-green-100 text-green-600"
                            : item.status === "Rejected"
                              ? "bg-red-100 text-red-600"
                              : item.status === "Pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {isModalOpen && selectedInsurance && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl w-[950px] shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b bg-slate-50">
                <h2 className="text-lg font-semibold text-slate-800">
                  Insurance Details Overview
                </h2>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-100"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="p-3">
                <div className="grid grid-cols-5 gap-5">
                  <div className="bg-blue-50 p-2 rounded-xl flex gap-5 items-center border border-blue-200">
                    <FaHospital className="text-blue-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">
                        Insurance Provider
                      </p>
                      <p className="font-semibold text-slate-800">
                        {selectedInsurance.provider}
                      </p>
                    </div>
                  </div>

                  <div className="bg-indigo-50 p-2 rounded-xl flex gap-5 items-center border border-indigo-200">
                    <FaFileInvoice className="text-indigo-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Policy Number</p>
                      <p className="font-semibold text-slate-800">
                        {selectedInsurance.policy}
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-2 rounded-xl flex gap-5 items-center border border-blue-200">
                    <FaCalendarAlt className="text-blue-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Valid Till</p>
                      <p className="font-semibold text-slate-800">
                        31 Dec 2026
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 p-2 rounded-xl flex gap-5 items-center border border-green-200">
                    <FaCheckCircle className="text-green-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Pre-Authorization</p>
                      <p className="font-semibold text-green-600">Approved</p>
                    </div>
                  </div>

                  <div className="bg-orange-50 p-2 rounded-xl flex gap-5 items-center border border-orange-200">
                    <FaCheckCircle className="text-orange-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Claim Status</p>
                      <p className="font-semibold text-orange-600">
                        {selectedInsurance.status}
                      </p>
                    </div>
                  </div>

                  <div className="bg-cyan-50 p-2 rounded-xl flex gap-5 items-center border border-cyan-200">
                    <FaUser className="text-cyan-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Policy Holder</p>
                      <p className="font-semibold text-slate-800">
                        {selectedInsurance.holder}
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-xl flex gap-5 items-center border border-blue-200">
                    <FaShieldAlt className="text-blue-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Coverage Amount</p>
                      <p className="font-semibold text-slate-800">₹ 5,00,000</p>
                    </div>
                  </div>

                  <div className="bg-green-50 p-3 rounded-xl flex gap-5 items-center border border-green-200">
                    <FaMoneyBillWave className="text-green-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Balance Coverage</p>
                      <p className="font-semibold text-slate-800">₹ 1,80,000</p>
                    </div>
                  </div>

                  <div className="bg-emerald-50 p-3 rounded-xl flex gap-5 items-center border border-emerald-200">
                    <FaCheckCircle className="text-emerald-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">
                        Cashless Eligibility
                      </p>
                      <p className="font-semibold text-emerald-600">Eligible</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl flex gap-5 items-center border border-slate-200">
                    <FaClock className="text-slate-500 text-xl mb-2" />
                    <div>
                      <p className="text-xs text-gray-500">Last Updated</p>
                      <p className="font-semibold text-slate-800">
                        23 May 2026
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Insurance;
