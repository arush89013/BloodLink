"use client";

import { useState } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const SAMPLE_ALERTS = [
  {
    id: 1,
    hospital: "AIIMS Bhopal",
    bloodGroup: "O+",
    units: 2,
    area: "Saket Nagar, Bhopal",
    time: "10 mins ago",
  },
  {
    id: 2,
    hospital: "Chirayu Medical College",
    bloodGroup: "O+",
    units: 1,
    area: "Bairagarh, Bhopal",
    time: "35 mins ago",
  },
];

export default function DonorPortalPage() {
  const [available, setAvailable] = useState(true);
  const [responses, setResponses] = useState<Record<number, string>>({});

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
            UI Wireframe • Donor Section
          </span>
          <h1 className="text-2xl font-bold text-slate-900">Donor Portal</h1>
        </div>
        <button
          onClick={() => setAvailable((prev) => !prev)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            available
              ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
              : "bg-slate-200 text-slate-700 border border-slate-300"
          }`}
        >
          Status: {available ? "Available to Donate" : "Unavailable"}
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Donor Registration / Profile
          </h2>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-3 text-sm"
          >
            <div>
              <label className="block font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Blood Group
                </label>
                <select className="w-full rounded-lg border border-slate-300 px-3 py-2">
                  {BLOOD_GROUPS.map((bg) => (
                    <option key={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+91 98XXXXXX10"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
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
                  Area / Locality
                </label>
                <input
                  type="text"
                  placeholder="MP Nagar"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-red-600 py-2.5 font-medium text-white hover:bg-red-700 transition"
            >
              Save Donor Profile
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Incoming Emergency Alerts
          </h2>
          <div className="space-y-3">
            {SAMPLE_ALERTS.map((alert) => {
              const status = responses[alert.id];
              return (
                <div
                  key={alert.id}
                  className="rounded-lg border border-slate-200 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">
                      {alert.hospital}
                    </span>
                    <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
                      {alert.bloodGroup} • {alert.units} Unit(s)
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {alert.area} • {alert.time}
                  </p>
                  {status ? (
                    <p className="text-xs font-semibold text-slate-700">
                      Response recorded: {status}
                    </p>
                  ) : (
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() =>
                          setResponses((r) => ({ ...r, [alert.id]: "Accepted" }))
                        }
                        className="rounded bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() =>
                          setResponses((r) => ({ ...r, [alert.id]: "Declined" }))
                        }
                        className="rounded border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
