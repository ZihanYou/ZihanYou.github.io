export function WorkYear({ year }: { year?: number }) {
  if (!year) return null;
  return <span className="work-year">Worked on in {year}</span>;
}
