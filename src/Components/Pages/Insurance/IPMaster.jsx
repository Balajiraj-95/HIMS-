import React from "react";
import Layout from "../../Layout/Layout";

function IPMaster() {
  return (
    <Layout>
      <div>
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-bold font-sans mb-4">Insurance Plan Master</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Plan Name</label>
              <input
                type="text"
                placeholder="Enter Plan Name"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Plan Code</label>
              <input
                type="text"
                placeholder="Enter Plan Code"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Insurance Company</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Select Company</option>
                <option>Star Health</option>
                <option>ICICI Lombard</option>
                <option>HDFC ERGO</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Policy Type</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Individual</option>
                <option>Family Floater</option>
                <option>Corporate</option>
                <option>Government Scheme</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Coverage Limit</label>
              <input
                type="text"
                placeholder="₹ 5,00,000"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Room Rent Limit</label>
              <input
                type="text"
                placeholder="₹ 5,000 / Day"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">ICU Rent Limit</label>
              <input
                type="text"
                placeholder="₹ 10,000 / Day"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Co-Pay %</label>
              <input
                type="number"
                placeholder="10"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Deductible Amount</label>
              <input
                type="text"
                placeholder="₹ 50,000"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Pre Hospitalization Days
              </label>
              <input
                type="number"
                placeholder="30"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Post Hospitalization Days
              </label>
              <input
                type="number"
                placeholder="60"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Cashless Facility</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Available</option>
                <option>Not Available</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Maternity Coverage</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Covered</option>
                <option>Not Covered</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">
                Critical Illness Coverage
              </label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Covered</option>
                <option>Not Covered</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">
                Waiting Period (Months)
              </label>
              <input
                type="number"
                placeholder="24"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Status</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="">
              <label className="text-sm font-medium">Exclusions</label>
              <textarea
                rows={3}
                placeholder="Enter Exclusions"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div className="">
              <label className="text-sm font-medium">Remarks</label>
              <textarea
                rows={2}
                placeholder="Enter Remarks"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <button className="px-4 py-2 border rounded-lg">Cancel</button>

            <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg">
              Save
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default IPMaster;
