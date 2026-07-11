import { FiDownload, FiPrinter } from "react-icons/fi";

const medications = [
  {
    medicine: "Paracetamol",
    dose: "650 mg",
    duration: "5 Days",
    instruction: "After Food",
  },
  {
    medicine: "Pantoprazole",
    dose: "40 mg",
    duration: "5 Days",
    instruction: "Before Food",
  },
  {
    medicine: "Levocetirizine",
    dose: "5 mg",
    duration: "5 Days",
    instruction: "Night",
  },
];

export default function DischargeSummary() {
  return (
    <div className="space-y-5">

      {/* Clinical Summary */}

      <div className="rounded-xl border bg-white">

        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-[#283593]">
            Clinical Summary
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-5 p-5">

          <div>
            <label className="text-xs font-semibold text-gray-500">
              Primary Diagnosis
            </label>

            <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
              Acute Respiratory Infection
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500">
              Final Diagnosis
            </label>

            <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
              Acute Respiratory Infection
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500">
              Procedures
            </label>

            <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
              Nebulization, IV Therapy
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500">
              Condition at Discharge
            </label>

            <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
              Improved
            </div>
          </div>

          <div className="col-span-2">
            <label className="text-xs font-semibold text-gray-500">
              Clinical Notes
            </label>

            <div className="mt-1 rounded-lg border bg-gray-50 p-3 text-sm leading-6">
              Patient responded well to treatment.
              Vital signs are stable.
              No respiratory distress noted.
              Continue medications as prescribed and attend follow-up.
            </div>
          </div>

        </div>

      </div>

      {/* Discharge Medications */}

      <div className="rounded-xl border bg-white">

        <div className="flex items-center justify-between border-b px-5 py-3">

          <h2 className="text-sm font-semibold text-[#283593]">
            Discharge Medications
          </h2>

          <div className="flex gap-2">

            <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs hover:bg-gray-50">
              <FiPrinter />
              Print
            </button>

            <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs hover:bg-gray-50">
              <FiDownload />
              PDF
            </button>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="min-w-full text-xs">

            <thead className="bg-gray-50 text-gray-700">

              <tr>

                <th className="p-3 text-left">
                  Medication
                </th>

                <th className="p-3 text-left">
                  Dose
                </th>

                <th className="p-3 text-left">
                  Duration
                </th>

                <th className="p-3 text-left">
                  Instructions
                </th>

              </tr>

            </thead>

            <tbody>

              {medications.map((item, index) => (

                <tr
                  key={index}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3 font-medium">
                    {item.medicine}
                  </td>

                  <td className="p-3">
                    {item.dose}
                  </td>

                  <td className="p-3">
                    {item.duration}
                  </td>

                  <td className="p-3">
                    {item.instruction}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
            {/* Follow-up & Billing */}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Follow-up */}

        <div className="rounded-xl border bg-white">

          <div className="border-b px-5 py-3">
            <h2 className="text-sm font-semibold text-[#283593]">
              Follow-up Details
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 p-5">

            <div>
              <label className="text-xs font-semibold text-gray-500">
                Follow-up Date
              </label>

              <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
                08 Jul 2026
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500">
                Review After
              </label>

              <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
                7 Days
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500">
                Department
              </label>

              <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
                General Medicine
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500">
                Doctor
              </label>

              <div className="mt-1 rounded-lg border bg-gray-50 p-2 text-sm">
                Dr. Hari Prakash
              </div>
            </div>

          </div>

        </div>

        {/* Billing Clearance */}

        <div className="rounded-xl border bg-white">

          <div className="border-b px-5 py-3">
            <h2 className="text-sm font-semibold text-[#283593]">
              Billing Clearance
            </h2>
          </div>

          <div className="space-y-3 p-5">

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm">
                Consultation Charges
              </span>

              <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                Cleared
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm">
                Pharmacy Bill
              </span>

              <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                Cleared
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm">
                Lab Bill
              </span>

              <span className="rounded bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                Cleared
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm">
                Insurance
              </span>

              <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
                Approved
              </span>
            </div>

            <div className="mt-3 rounded-lg bg-cyan-50 p-3">

              <div className="flex items-center justify-between">

                <span className="font-medium">
                  Outstanding Amount
                </span>

                <span className="text-lg font-bold text-green-600">
                  ₹0
                </span>

              </div>

            </div>

          </div>

        </div>
    {/* Document Verification */}

      <div className="rounded-xl border bg-white">

        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-[#283593]">
            Document Verification
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 p-5">

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Discharge Summary Signed
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Prescription Attached
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Lab Reports Attached
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Radiology Reports Attached
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Consent Form Available
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked readOnly />
            Insurance Documents Attached
          </label>

        </div>

      </div>
      </div>

  
            {/* Bed Release & Approval Timeline */}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        {/* Bed Release */}

        <div className="rounded-xl border bg-white">

          <div className="border-b px-5 py-3">
            <h2 className="text-sm font-semibold text-[#283593]">
              Bed Release
            </h2>
          </div>

          <div className="space-y-4 p-5">

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm text-gray-600">
                Current Bed
              </span>

              <span className="font-semibold">
                Ward A / Room 12 / Bed B-12
              </span>
            </div>

            <div className="space-y-3">

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked
                  readOnly
                  className="h-4 w-4 accent-cyan-600"
                />
                Mark Bed Available
              </label>

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked
                  readOnly
                  className="h-4 w-4 accent-cyan-600"
                />
                Notify Housekeeping
              </label>

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked
                  readOnly
                  className="h-4 w-4 accent-cyan-600"
                />
                Close IP Admission
              </label>

            </div>

          </div>

        </div>

        {/* Approval Timeline */}

        <div className="rounded-xl border bg-white">

          <div className="border-b px-5 py-3">
            <h2 className="text-sm font-semibold text-[#283593]">
              Approval Timeline
            </h2>
          </div>

          <div className="p-5">

            <div className="space-y-4">

              {[
                ["Doctor Completed", "Completed"],
                ["Nurse Verified", "Completed"],
                ["Billing Cleared", "Completed"],
                ["Pharmacy Cleared", "Completed"],
                ["Admin Approval", "Pending"],
              ].map(([title, status]) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <span className="text-sm font-medium">
                    {title}
                  </span>

                  <span
                    className={`rounded px-2 py-1 text-xs font-semibold ${
                      status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {status}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

      {/* Admin Remarks */}

      <div className="rounded-xl border bg-white">

        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-[#283593]">
            Admin Remarks
          </h2>
        </div>

        <div className="p-5">

          <textarea
            rows={4}
            placeholder="Enter remarks..."
            className="w-full rounded-lg border p-3 text-sm outline-none focus:border-cyan-500"
          />

        </div>

      </div>

      {/* Footer Buttons */}

      <div className="flex justify-end gap-3">

 

        <button className="rounded-lg bg-cyan-600 px-5 py-2 text-sm font-medium text-white hover:bg-cyan-700">
          Approve & Discharge
        </button>

      </div>

    </div>
  );
}