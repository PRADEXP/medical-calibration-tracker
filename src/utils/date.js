// Date-only helpers avoid most timezone surprises for calibration due dates.
export function addDays(dateString, days) {
  if (!dateString || !days) return dateString;
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + Number(days));
  return date.toISOString().slice(0, 10);
}

export function daysBetween(fromDate, toDate) {
  if (!fromDate || !toDate) return null;
  const from = new Date(`${fromDate}T00:00:00`);
  const to = new Date(`${toDate}T00:00:00`);
  return Math.ceil((to - from) / (1000 * 60 * 60 * 24));
}

export function todayString() {
  // Use local calendar date rather than UTC date.
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(dateString) {
  if (!dateString) return "Not set";
  return new Date(`${dateString}T12:00:00`).toLocaleDateString();
}