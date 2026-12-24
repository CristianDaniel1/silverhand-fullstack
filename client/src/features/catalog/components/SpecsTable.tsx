interface SpecsTableProps {
  specs: Record<string, string>;
}

/** Technical specs of an instrument, such as body wood and pickups. */
export const SpecsTable = ({ specs }: SpecsTableProps) => (
  <dl className="divide-y divide-line border-y border-line">
    {Object.entries(specs).map(([specName, specValue]) => (
      <div key={specName} className="grid grid-cols-[minmax(8rem,1fr)_minmax(0,2fr)] gap-4 py-3">
        <dt className="text-sm font-semibold text-smoke">{specName}</dt>
        <dd className="text-ink">{specValue}</dd>
      </div>
    ))}
  </dl>
);
