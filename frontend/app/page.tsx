export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="max-w-2xl text-center space-y-6">
        <span className="inline-block rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-700">
          Every Drop Counts. Every Second Matters.
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
          BLOOD<span className="text-red-600">LINK</span>
        </h1>
        <p className="text-lg text-slate-600">
          Emergency Blood Donor Finder — connecting patients and hospitals with
          nearby, available donors based on blood group and location.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700 transition">
            Find Blood Donors
          </button>
          <button className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 hover:bg-slate-100 transition">
            Register as Donor
          </button>
        </div>
      </div>
    </main>
  );
}
