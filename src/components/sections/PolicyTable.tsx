import type { ReactNode } from 'react';

interface PolicyTableProps {
  caption: string;
  headers: string[];
  rows: [string, ...ReactNode[]][];
}

export function PolicyTable({ caption, headers, rows }: PolicyTableProps) {
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-navy/15">
      <table className="block w-full text-left text-sm leading-relaxed sm:table">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-navy text-white max-sm:sr-only">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-navy/10 sm:table-row-group">
          {rows.map(([label, ...values]) => (
            <tr key={label} className="block align-top even:bg-surface sm:table-row">
              <th
                scope="row"
                className="block px-4 pt-4 font-semibold text-navy sm:table-cell sm:w-[30%] sm:py-3"
              >
                {label}
              </th>
              {values.map((value, index) => (
                <td
                  key={headers[index + 1]}
                  className="block px-4 pt-1 pb-1 last:pb-4 sm:table-cell sm:py-3"
                >
                  {values.length > 1 && (
                    <span aria-hidden="true" className="mr-2 font-medium text-navy sm:hidden">
                      {headers[index + 1]}
                    </span>
                  )}
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
