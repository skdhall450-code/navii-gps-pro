"use client";

export default function DashboardCard() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0B244F] to-[#07152E] p-3 shadow-xl shadow-black/20 sm:p-6">
      <p className="relative mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
        Illustrative dashboard — sample visual, not live fleet data
      </p>

      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
          backgroundSize: "35px 35px",
        }}
      />

      <div className="relative z-20 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex gap-2" aria-hidden="true">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <span className="text-sm font-medium text-blue-300">NAVII Dashboard</span>
        </div>

        <div className="p-3 sm:p-6">
          <div className="flex items-center justify-between rounded-2xl bg-cyan-500/10 p-5">
            <div>
              <p className="text-sm text-slate-300">Vehicle overview</p>
              <h3 className="mt-2 text-2xl font-bold text-white">Fleet visibility</h3>
              <p className="mt-1 text-xs text-slate-400">Illustrative interface label</p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20" aria-hidden="true">
              <div className="h-5 w-5 rounded-full bg-green-400" />
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 text-sm text-blue-300">Journey analytics preview</p>
            <div className="flex h-40 items-end gap-3" aria-hidden="true">
              {[45, 80, 60, 95, 75, 110, 90].map((height, i) => (
                <div
                  key={i}
                  className="w-full rounded-t-xl bg-gradient-to-t from-cyan-500 via-sky-400 to-blue-300"
                  style={{ height }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-400">Decorative sample chart; no operational totals are represented.</p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-blue-300">Vehicle route preview</span>
              <span className="rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-200">Illustration</span>
            </div>
            <div className="relative h-44 overflow-hidden rounded-2xl bg-[#081C3D]">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 200" aria-hidden="true">
                <path d="M40 150 C120 70 220 150 340 60" fill="none" stroke="#22d3ee" strokeWidth="3" strokeDasharray="8 8" />
              </svg>
              <div className="absolute h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" aria-hidden="true" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300" aria-hidden="true" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {[
              ["Alerts", "Configured events"],
              ["Fuel", "Monitoring view"],
              ["Drivers", "Fleet records"],
            ].map(([label, description]) => (
              <div key={label} className="rounded-2xl bg-white/5 p-2 text-center sm:p-4">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-semibold text-blue-200">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
