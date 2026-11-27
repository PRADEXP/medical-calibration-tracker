// All records are stored in the current browser using LocalStorage.
// Data is not shared between browsers or computers.
const STORAGE_KEY = "medical-calibration-tracker-v1";

export function loadAppData(defaults) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAppData(defaults);
      return defaults;
    }

    const parsed = JSON.parse(raw);
    // Merge with defaults so new collections can be introduced safely.
    return { ...defaults, ...parsed };
  } catch (error) {
    console.error("Could not load saved application data:", error);
    return defaults;
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Could not save application data:", error);
    alert("The browser could not save the data. Check available storage.");
  }
}

export function clearAppData() {
  localStorage.removeItem(STORAGE_KEY);
}