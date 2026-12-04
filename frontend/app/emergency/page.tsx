"use client";

import { useState } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const SAMPLE_HOSPITALS = [
  {
    id: 1,
    name: "AIIMS Bhopal Blood Bank",
    area: "Saket Nagar, Bhopal",
    distance: "2.4 km",
    availableGroups: ["O+", "A+", "B+", "AB+"],
    units: 6,
    phone: "+91 755-2672355",
  },
  {
    id: 2,
    name: "Hamidia Hospital Blood Centre",
    area: "Royal Market, Bhopal",
    distance: "4.1 km",
    availableGroups: ["O+", "O-", "B+", "B-"],
    units: 4,
    phone: "+91 755-2540590",
  },
  {
    id: 3,
    name: "Bansal Hospital Blood Bank",
    area: "Shahpura, Bhopal",
    distance: "5.3 km",
    availableGroups: ["A+", "A-", "O+", "AB-"],
    units: 3,
    phone: "+91 755-4086000",
  },
  {
    id: 4,
    name: "Chirayu Medical College Blood Bank",
    area: "Bairagarh, Bhopal",
    distance: "8.7 km",
    availableGroups: ["O+", "A+", "B+", "O-", "AB+"],
    units: 5,
    phone: "+91 755-6679000",
  },
];

export default function EmergencyModePage() {
  const [selectedGroup, setSelectedGroup] = useState("O+");

  const matchingHospitals = SAMPLE_HOSPITALS.filter((h) =>
    h.availableGroups.includes(selectedGroup)
  );

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div className="space-y-1">
        <span className="inline-block rounded-full bg-red-100 px-3 py-0.5 text-xs font-semibold text-red-700">
          Emergency Mode
        </span>
        <h1 className="text-2xl font-bold text-slate-900">
          Find Nearest Hospitals with Blood
        </h1>
        <p className="text-sm text-slate-600">
          Select the required blood group to see nearby hospitals with available
          stock.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-semibold text-slate-700">
          Select Blood Group
        </h2>
        <div className="flex flex-wrap gap-2">
          {BLOOD_GROUPS.map((bg) => (
            <button
              key={bg}
              type="button"
              onClick={() => setSelectedGroup(bg)}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                selectedGroup === bg
                  ? "bg-red-600 text-white shadow-sm"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {bg}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Nearest Hospitals ({matchingHospitals.length} found for{" "}
            <span className="text-red-600">{selectedGroup}</span>)
          </h2>
          {matchingHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-900">{hospital.name}</h3>
                <p className="text-xs text-slate-500">
                  {hospital.area} • {hospital.distance} away
                </p>
                <p className="text-xs font-medium text-slate-700">
                  Contact: {hospital.phone}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  {hospital.units} Units
                </span>
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-dashed border-slate-300 bg-slate-100 p-6 flex flex-col items-center justify-center text-center min-h-[260px]">
          <p className="text-sm font-semibold text-slate-700">
            Hospital Map View (Coming in Phase 4)
          </p>
          <p className="mt-1 text-xs text-slate-500 max-w-xs">
            OpenStreetMap will display pins for nearby hospitals with{" "}
            {selectedGroup} blood stock.
          </p>
        </section>
      </div>
    </main>
  );
}
