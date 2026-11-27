// Demo records are loaded only when this browser has no saved application data.
const today = new Date();
const dateDaysAgo = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const initialDevices = [
  {
    id: "DEV-001",
    name: "Patient Monitoring System",
    serialNumber: "PMS-2026-001",
    manufacturer: "MedTech Instruments",
    department: "ICU",
    status: "Active"
  },
  {
    id: "DEV-002",
    name: "Infusion Pump",
    serialNumber: "IP-2026-014",
    manufacturer: "Care Systems",
    department: "Emergency",
    status: "Active"
  }
];

export const initialComponents = [
  {
    id: "CMP-001",
    deviceId: "DEV-001",
    name: "Sensor Module",
    calibrationMode: "combined",
    maximumUsage: 100,
    currentUsage: 80,
    calibrationIntervalDays: 60,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(35),
    notes: "Demo component"
  },
  {
    id: "CMP-002",
    deviceId: "DEV-001",
    name: "Pressure Transducer",
    calibrationMode: "time",
    maximumUsage: 0,
    currentUsage: 0,
    calibrationIntervalDays: 30,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(28),
    notes: ""
  },
  {
    id: "CMP-003",
    deviceId: "DEV-002",
    name: "Flow Control Assembly",
    calibrationMode: "usage",
    maximumUsage: 50,
    currentUsage: 12,
    calibrationIntervalDays: 0,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(10),
    notes: ""
  }
];

export const initialUsageHistory = [];
export const initialCalibrationHistory = [];
