import Link from "next/link";

const STEPS = [
  {
    step: "1. Register",
    desc: "Donors add blood group, city/area, contact details, and availability.",
  },
  {
    step: "2. Request",
    desc: "Patients or hospitals submit blood group, units, and hospital details.",
  },
  {
    step: "3. Match & Respond",
    desc: "BLOODLINK finds nearby matches and alerts donors to accept or decline.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 space-y-16">
      <section className="text-center space-y-6">
        <span className="inline-block rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
          Every Drop Counts. Every Second Matters.
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
          BLOOD<span className="text-red-600">LINK</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600">
          Emergency Blood Donor Finder — connecting patients and hospitals with
          nearby, available donors based on blood group and location.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/request"
            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700 transition"
          >
            Find Blood Donors
          </Link>
          <Link
            href="/donor"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            Register as Donor
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-2"
          >
            <h2 className="font-semibold text-slate-900">{item.step}</h2>
            <p className="text-sm text-slate-600">{item.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
