// Creates readable IDs for this local prototype.
// A production backend should generate unique IDs centrally.
export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}