/** "2026-09-11" -> "September 11, 2026" */
export function formatDate(date: string) {
  // A bare date would parse as UTC midnight and can land on the day before;
  // reading it as local midnight keeps the day as written.
  const target = new Date(date.includes("T") ? date : `${date}T00:00:00`);
  return target.toLocaleString("en-us", { month: "long", day: "numeric", year: "numeric" });
}
