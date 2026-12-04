const SAMPLE_REQUESTS = [
  {
    id: "REQ-101",
    bloodGroup: "O+",
    units: 2,
    hospital: "AIIMS Bhopal",
    city: "Bhopal",
    status: "Responded",
  },
  {
    id: "REQ-102",
    bloodGroup: "B-",
    units: 1,
    hospital: "Hamidia Hospital",
    city: "Bhopal",
    status: "Pending",
  },
  {
    id: "REQ-103",
    bloodGroup: "A+",
    units: 3,
    hospital: "Bansal Hospital",
    city: "Bhopal",
    status: "Fulfilled",
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
          UI Wireframe • Admin Section
        </span>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Registered Donors</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">42</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Active Requests</p>
          <p className="mt-1 text-2xl font-bold text-red-600">5</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Fulfilled Requests</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">18</p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Blood Requests
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Request ID</th>
                <th className="pb-3 font-medium">Blood Group</th>
                <th className="pb-3 font-medium">Units</th>
                <th className="pb-3 font-medium">Hospital</th>
                <th className="pb-3 font-medium">City</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SAMPLE_REQUESTS.map((req) => (
                <tr key={req.id}>
                  <td className="py-3 font-medium text-slate-900">{req.id}</td>
                  <td className="py-3 font-bold text-red-600">
                    {req.bloodGroup}
                  </td>
                  <td className="py-3 text-slate-700">{req.units}</td>
                  <td className="py-3 text-slate-700">{req.hospital}</td>
                  <td className="py-3 text-slate-700">{req.city}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
