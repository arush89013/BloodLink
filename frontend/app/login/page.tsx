"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

type Role = "donor" | "finder" | "hospital";

const ROLE_LABELS: Record<Role, string> = {
  donor: "Donor",
  finder: "Blood Finder",
  hospital: "Hospital",
};

const ROLE_ROUTES: Record<Role, string> = {
  donor: "/donor",
  finder: "/request",
  hospital: "/admin",
};

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("donor");
  const [authType, setAuthType] = useState<"signin" | "signup">("signin");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(ROLE_ROUTES[role]);
  };

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">
            {authType === "signin" ? "Login to BLOODLINK" : "Register"}
          </h1>
          <p className="text-sm text-slate-500">
            Select your role to continue to your portal.
          </p>
        </div>

        {/* Role Selector: Donor vs Blood Finder vs Hospital */}
        <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 text-sm font-medium">
          {(["donor", "finder", "hospital"] as Role[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-md py-2 transition ${
                role === r
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {ROLE_LABELS[r]}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          {authType === "signup" && (
            <>
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  {role === "hospital" ? "Hospital / Blood Bank Name" : "Full Name"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    role === "hospital"
                      ? "e.g. AIIMS Bhopal Blood Bank"
                      : "e.g. Aarav Sharma"
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXXXXX10"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                {role === "donor" ? (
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
                ) : (
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Bhopal"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <div>
            <label className="block font-medium text-slate-700 mb-1">
              {authType === "signin" ? "Email or Phone" : "Email Address"}
            </label>
            <input
              type="text"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>

          {authType === "signup" && (
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                required
                className="h-4 w-4 rounded border-slate-300 accent-slate-900"
              />
              <span>I agree to the terms &amp; conditions</span>
            </label>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-800 transition"
          >
            {authType === "signin" ? "Login" : "Register"}
          </button>

          <p className="text-center text-sm text-slate-600 pt-1">
            {authType === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => setAuthType("signup")}
                  className="font-semibold text-slate-900 hover:underline"
                >
                  Register
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setAuthType("signin")}
                  className="font-semibold text-slate-900 hover:underline"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </form>

        {/* Option to switch to Emergency Mode */}
        <div className="border-t border-slate-200 pt-4 text-center space-y-2">
          <p className="text-xs text-slate-500">
            Need blood urgently without logging in?
          </p>
          <Link
            href="/emergency"
            className="inline-block w-full rounded-lg border border-red-200 bg-red-50 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 transition"
          >
            Switch to Emergency Mode
          </Link>
        </div>
      </div>
    </main>
  );
}
