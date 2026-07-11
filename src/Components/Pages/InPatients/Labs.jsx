import { FiSearch, FiDownload, FiEye } from "react-icons/fi";

const reports = [
  {
    id: "LAB-1008",
    test: "CBC",
    sample: "01 Jul 2026",
    report: "01 Jul 2026",
    doctor: "Dr. Hari",
    status: "Completed",
  },
  {
    id: "LAB-1007",
    test: "LFT",
    sample: "30 Jun 2026",
    report: "30 Jun 2026",
    doctor: "Dr. Hari",
    status: "Completed",
  },
  {
    id: "LAB-1006",
    test: "Blood Sugar",
    sample: "30 Jun 2026",
    report: "-",
    doctor: "Dr. Hari",
    status: "Pending",
  },
  {
    id: "LAB-1005",
    test: "Thyroid",
    sample: "29 Jun 2026",
    report: "-",
    doctor: "Dr. Hari",
    status: "Pending",
  },
];

export default function Labs() {
  return (
    <div className="rounded-lg border bg-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-sm font-semibold text-[#3b3f97]">Lab Reports</h2>
        <div className="flex gap-3">
          <input
            type="date"
            className="h-8 rounded-md border border-[#e5e7eb] bg-white px-4 text-[13px] font-semibold text-[#111827] outline-none focus:border-[#5b5bd6]"
          />
          <div className="relative">
            <FiSearch className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="rounded-lg border py-2 pl-9 pr-3 text-xs outline-none"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead className="bg-gray-50 text-gray-700">
            <tr>
              <th className="p-3 text-left">Report ID</th>
              <th className="p-3 text-left">Test</th>
              <th className="p-3 text-left">Sample Date</th>
              <th className="p-3 text-left">Report Date</th>
              <th className="p-3 text-left">Doctor</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((item, i) => (
              <tr key={i} className="border-t hover:bg-gray-50">
                <td className="p-3">{item.id}</td>
                <td className="p-3 font-medium">{item.test}</td>
                <td className="p-3">{item.sample}</td>
                <td className="p-3">{item.report}</td>
                <td className="p-3">{item.doctor}</td>

                <td className="p-3">
                  <span
                    className={`rounded px-2 py-1 text-[10px] ${
                      item.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex gap-3 justify-center">
                    <button className="rounded border p-2 text-blue-600 hover:bg-blue-50">
                      <FiEye size={14} />
                    </button>
                    <button className="rounded border p-2 text-blue-600 hover:bg-blue-50">
                      <FiDownload size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
