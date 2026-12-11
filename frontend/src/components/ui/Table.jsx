export function Table({
  columns = [],
  data = [],
  keyField = 'id',
  onRowClick,
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-cream-200 bg-[#FFFDF9] shadow-soft">
      <table className="min-w-full divide-y divide-cream-200 text-left text-sm">
        <thead className="bg-cream-100/70 text-[11px] font-semibold uppercase tracking-wider text-espresso-600">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 ${col.headerClassName || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-cream-100">
          {data.map((row) => (
            <tr
              key={row[keyField]}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={
                onRowClick
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onRowClick(row);
                      }
                    }
                  : undefined
              }
              tabIndex={onRowClick ? 0 : undefined}
              className={`transition-colors duration-150 ${
                onRowClick
                  ? 'cursor-pointer hover:bg-bakery-50/70 focus:bg-bakery-50/70 focus:outline-none'
                  : 'hover:bg-cream-50/80'
              }`}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-espresso-700 tabular-nums ${col.cellClassName || ''}`}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
