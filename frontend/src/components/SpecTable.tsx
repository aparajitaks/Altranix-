import React from "react";

interface SpecTableProps {
  specs: Array<{ label: string; value: string }>;
  caption?: string;
}

export function SpecTable({
  specs,
  caption = "Technical Specifications",
}: SpecTableProps) {
  if (specs.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-card border border-surface-border bg-white shadow-card">
      <div className="border-b border-surface-border bg-surface-bg px-5 py-3.5">
        <h2 className="font-heading text-lg font-bold text-navy-900">{caption}</h2>
      </div>
      <div className="table-scroll-container">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <tbody className="divide-y divide-surface-border">
            {specs.map((spec) => (
              <tr key={spec.label} className="hover:bg-surface-bg/50">
                <th
                  scope="row"
                  className="w-2/5 bg-surface-bg/40 px-5 py-3.5 font-semibold text-navy-900"
                >
                  {spec.label}
                </th>
                <td className="px-5 py-3.5 text-ink">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
