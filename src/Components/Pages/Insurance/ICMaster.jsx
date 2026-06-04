import React from "react";
import Layout from "../../Layout/Layout";

function ICMaster() {
  return (
    <Layout>
      <div>
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-bold font-sans mb-4">
            Insurance Company Master
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium">
                Insurance Company Name
              </label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Enter Company Name"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Company Code / ID</label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Enter Company Code"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Insurance Type</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Select Type</option>
                <option>Private</option>
                <option>Government</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Contact Person</label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Contact Person"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Phone Number"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input
                type="email"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Email"
              />
            </div>
            <div>
              <label className="text-sm font-medium">GST Number</label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="GST Number"
              />
            </div>

            <div>
              <label className="text-sm font-medium">VAT Details</label>
              <input
                type="text"
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="VAT Details"
              />
            </div>

            <div>
              <label className="text-sm font-medium">TPA Association</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Select TPA</option>
                <option>Medi Assist</option>
                <option>Health India TPA</option>
                <option>Paramount TPA</option>
              </select>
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
              <label className="text-sm font-medium">Status</label>
              <select className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="">
              <label className="text-sm font-medium">Address</label>
              <textarea
                rows={3}
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Enter Address"
              />
            </div>
            <div className="">
              <label className="text-sm font-medium">Remarks</label>
              <textarea
                rows={2}
                className="w-full mt-1 border rounded-lg px-3 py-2 outline-none text-xs focus:ring-1 focus:ring-cyan-500"
                placeholder="Enter Remarks"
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

export default ICMaster;
