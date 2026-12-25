"use client";

import { useMemo, useState } from "react";

export type AIS140VillageRecord = {
  lgdVillageCode: string | number;
  villageName: string;
  subdistrictCode: string | number;
  subdistrictName: string;
  pinCodes: string[];
};

type Props = {
  districtName: string;
  villages: AIS140VillageRecord[];
  pageSize?: number;
};

export default function AIS140VillageDirectory({
  districtName,
  villages,
  pageSize = 40,
}: Props) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("en-IN");
    if (!term) return villages;
    return villages.filter((village) =>
      [
        village.villageName,
        village.subdistrictName,
        village.lgdVillageCode,
        ...village.pinCodes,
      ]
        .join(" ")
        .toLocaleLowerCase("en-IN")
        .includes(term),
    );
  }, [query, villages]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <section
      aria-labelledby="ais140-village-directory-title"
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <div className="max-w-3xl">
        <h2
          id="ais140-village-directory-title"
          className="text-2xl font-bold text-slate-900"
        >
          Village and PIN code directory – {districtName}
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Search administrative village records by village, subdistrict, PIN
          code or LGD village code. This directory helps identify an enquiry
          location; it does not confirm device approval, technician coverage or
          appointment availability.
        </p>
      </div>

      <label
        htmlFor="ais140-village-search"
        className="mt-6 block text-sm font-semibold text-slate-800"
      >
        Search village, subdistrict, PIN code or LGD code
      </label>
      <input
        id="ais140-village-search"
        type="search"
        value={query}
        onChange={(event) => updateQuery(event.target.value)}
        placeholder="Example: village name or 140001"
        autoComplete="off"
        className="mt-2 w-full max-w-2xl rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
        <p aria-live="polite">
          Showing {visible.length ? (currentPage - 1) * pageSize + 1 : 0}–
          {(currentPage - 1) * pageSize + visible.length} of {filtered.length}{" "}
          matching villages
        </p>
        <p>{villages.length} village records in this district</p>
      </div>

      {visible.length > 0 ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Village
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Subdistrict
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  PIN code(s)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  LGD village code
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((village) => (
                <tr
                  key={String(village.lgdVillageCode)}
                  className="text-slate-700"
                >
                  <th scope="row" className="px-4 py-3 font-medium text-slate-900">
                    {village.villageName}
                  </th>
                  <td className="px-4 py-3">{village.subdistrictName}</td>
                  <td className="px-4 py-3">
                    {village.pinCodes.join(", ") || "—"}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {village.lgdVillageCode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
          No village records match this search. Try another village name, PIN
          code or LGD code.
        </p>
      )}

      {pageCount > 1 && (
        <nav
          aria-label="Village directory pages"
          className="mt-5 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={currentPage === 1}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {currentPage} of {pageCount}
          </span>
          <button
            type="button"
            onClick={() =>
              setPage((current) => Math.min(pageCount, current + 1))
            }
            disabled={currentPage === pageCount}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}
