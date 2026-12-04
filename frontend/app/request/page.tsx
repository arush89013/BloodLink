"use client";

import { useState } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const SAMPLE_MATCHES = [
  {
    id: 1,
    name: "Rohan Verma",
    bloodGroup: "O+",
    area: "MP Nagar, Bhopal",
    distance: "2.1 km",
    status: "Responded - Accepted",
  },
  {
    id: 2,
    name: "Sneha Patel",
    bloodGroup: "O+",
    area: "Arera Colony, Bhopal",
    distance: "3.8 km",
    status: "Notified - Pending",
  },
  {
    id: 3,
    name: "Vikram Joshi",
    bloodGroup: "O-",
    area: "Kolar Road, Bhopal",
    distance: "6.4 km",
    status: "Available",
  },
];

export default function BloodRequestPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
          UI Wireframe • Patient / Hospital Section
        </span>
        <h1 className="text-2xl font-bold text-slate-900">
          Submit Emergency Blood Request
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Request Details
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-3 text-sm"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Required Blood Group
                </label>
                <select className="w-full rounded-lg border border-slate-300 px-3 py-2">
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Units Needed
                </label>
                <input
                  type="number"
                  min={1}
                  defaultValue={2}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Hospital Name
              </label>
              <input
                type="text"
                placeholder="e.g. AIIMS Bhopal"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Bhopal"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Contact Phone
                </label>
                <input
                  type="tel"
                  placeholder="+91 98XXXXXX22"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-red-600 py-2.5 font-medium text-white hover:bg-red-700 transition"
            >
              Search Potential Donors
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Potential Matching Donors
            </h2>
            {submitted && (
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-medium text-emerald-700">
                Request Broadcasted
              </span>
            )}
          </div>
          <div className="space-y-3">
            {SAMPLE_MATCHES.map((donor) => (
              <div
                key={donor.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
              >
                <div>
                  <p className="font-semibold text-slate-900">{donor.name}</p>
                  <p className="text-xs text-slate-500">
                    {donor.area} • {donor.distance} away
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    {donor.status}
                  </p>
                </div>
                <span className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-bold text-red-700 border border-red-200">
                  {donor.bloodGroup}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-500">
            OpenStreetMap view placeholder (Phase 4 integration)
          </div>
        </section>
      </div>
    </main>
  );
}
