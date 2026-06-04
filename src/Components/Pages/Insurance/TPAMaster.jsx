import React from "react";
import Layout from "../../Layout/Layout";

function TPAMaster() {
  return (
    <Layout>
      <div>
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-bold font-sans mb-4">TPA Master</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium">TPA Name</label>
              <input
                type="text"
                placeholder="Enter TPA Name"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">TPA Code</label>
              <input
                type="text"
                placeholder="Enter TPA Code"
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

            <div>
              <label className="text-sm font-medium">Contact Person</label>
              <input
                type="text"
                placeholder="Contact Person"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Associated Insurance Company
              </label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Select Company</option>
                <option>Star Health</option>
                <option>ICICI Lombard</option>
                <option>HDFC ERGO</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Approval Workflow</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Manual Approval</option>
                <option>Auto Approval</option>
                <option>Hybrid Approval</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">
                Network Hospitals Count
              </label>
              <input
                type="number"
                placeholder="No of Hospitals"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Agreement Start Date
              </label>
              <input
                type="date"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Agreement End Date</label>
              <input
                type="date"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Turn Around Time (TAT)
              </label>
              <input
                type="text"
                placeholder="e.g. 48 Hours"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>
            <div className="">
              <label className="text-sm font-medium">Address</label>
              <textarea
                rows={3}
                placeholder="Enter Address"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
              />
            </div>
            <div className="">
              <label className="text-sm font-medium">Agreement Details</label>
              <textarea
                rows={3}
                placeholder="Enter Agreement Details"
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

export default TPAMaster;
