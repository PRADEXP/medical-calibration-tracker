
// Demo records for EquipSense Medical Equipment Tracking.
// These are illustrative records, not actual hospital equipment data.

const today = new Date();

const dateDaysAgo = (days) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

// --------------------------------------
// EQUIPMENT / DEVICES
// --------------------------------------

export const initialDevices = [
  {
    id: "DEV-001",
    name: "ICU Ventilator",
    serialNumber: "VENT-2026-001",
    manufacturer: "Demo Medical Systems",
    department: "ICU",
    criticalityClass: "H",
    status: "Active"
  },
  {
    id: "DEV-002",
    name: "Infusion Pump",
    serialNumber: "INF-2026-002",
    manufacturer: "Demo Healthcare Technologies",
    department: "Emergency",
    criticalityClass: "H",
    status: "Active"
  },
  {
    id: "DEV-003",
    name: "Patient Monitor",
    serialNumber: "MON-2026-003",
    manufacturer: "Demo Medical Systems",
    department: "ICU",
    criticalityClass: "H",
    status: "Active"
  },
  {
    id: "DEV-004",
    name: "Defibrillator",
    serialNumber: "DEF-2026-004",
    manufacturer: "Demo Healthcare Technologies",
    department: "Emergency",
    criticalityClass: "H",
    status: "Active"
  },
  {
    id: "DEV-005",
    name: "Dialysis Machine",
    serialNumber: "DIA-2026-005",
    manufacturer: "Demo Medical Systems",
    department: "Dialysis Unit",
    criticalityClass: "H",
    status: "Active"
  },
  {
    id: "DEV-006",
    name: "Patient Monitoring System",
    serialNumber: "PMS-2026-006",
    manufacturer: "Demo Medical Systems",
    department: "General Ward",
    criticalityClass: "M",
    status: "Active"
  },
  {
    id: "DEV-007",
    name: "Syringe Pump",
    serialNumber: "SYP-2026-007",
    manufacturer: "Demo Healthcare Technologies",
    department: "Operation Theatre",
    criticalityClass: "M",
    status: "Active"
  },
  {
    id: "DEV-008",
    name: "Portable Ventilator",
    serialNumber: "PVENT-2026-008",
    manufacturer: "Demo Medical Systems",
    department: "Emergency",
    criticalityClass: "H",
    status: "Active"
  }
];

// --------------------------------------
// COMPONENTS
// --------------------------------------

export const initialComponents = [
  {
    id: "CMP-001",
    deviceId: "DEV-001",
    name: "Air Pressure Sensor",
    calibrationMode: "combined",
    maximumUsage: 100,
    currentUsage: 88,
    calibrationIntervalDays: 60,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(35),
    notes: "Monitors ventilator air pressure."
  },
  {
    id: "CMP-002",
    deviceId: "DEV-001",
    name: "Oxygen Flow Sensor",
    calibrationMode: "usage",
    maximumUsage: 500,
    currentUsage: 320,
    calibrationIntervalDays: 0,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(20),
    notes: "Measures oxygen delivery flow."
  },
  {
    id: "CMP-003",
    deviceId: "DEV-002",
    name: "Pressure Transducer",
    calibrationMode: "time",
    maximumUsage: 0,
    currentUsage: 0,
    calibrationIntervalDays: 180,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(175),
    notes: "Infusion pressure monitoring."
  },
  {
    id: "CMP-004",
    deviceId: "DEV-002",
    name: "Flow Control Assembly",
    calibrationMode: "combined",
    maximumUsage: 200,
    currentUsage: 185,
    calibrationIntervalDays: 90,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(45),
    notes: "Controls infusion flow rate."
  },
  {
    id: "CMP-005",
    deviceId: "DEV-003",
    name: "ECG Sensor Module",
    calibrationMode: "time",
    maximumUsage: 0,
    currentUsage: 0,
    calibrationIntervalDays: 90,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(100),
    notes: "ECG signal measurement."
  },
  {
    id: "CMP-006",
    deviceId: "DEV-003",
    name: "Temperature Probe",
    calibrationMode: "usage",
    maximumUsage: 300,
    currentUsage: 120,
    calibrationIntervalDays: 0,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(25),
    notes: "Patient temperature measurement."
  },
  {
    id: "CMP-007",
    deviceId: "DEV-004",
    name: "Energy Measurement Module",
    calibrationMode: "combined",
    maximumUsage: 150,
    currentUsage: 145,
    calibrationIntervalDays: 90,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(95),
    notes: "Defibrillator energy output verification."
  },
  {
    id: "CMP-008",
    deviceId: "DEV-005",
    name: "Conductivity Sensor",
    calibrationMode: "time",
    maximumUsage: 0,
    currentUsage: 0,
    calibrationIntervalDays: 180,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(60),
    notes: "Dialysis fluid conductivity measurement."
  },
  {
    id: "CMP-009",
    deviceId: "DEV-006",
    name: "SpO2 Sensor",
    calibrationMode: "combined",
    maximumUsage: 250,
    currentUsage: 100,
    calibrationIntervalDays: 120,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(30),
    notes: "Oxygen saturation measurement."
  },
  {
    id: "CMP-010",
    deviceId: "DEV-007",
    name: "Syringe Drive Assembly",
    calibrationMode: "usage",
    maximumUsage: 400,
    currentUsage: 360,
    calibrationIntervalDays: 0,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(40),
    notes: "Syringe delivery mechanism."
  },
  {
    id: "CMP-011",
    deviceId: "DEV-008",
    name: "Ventilator Pressure Module",
    calibrationMode: "combined",
    maximumUsage: 100,
    currentUsage: 45,
    calibrationIntervalDays: 60,
    warningUsagePercent: 80,
    criticalUsagePercent: 90,
    lastCalibrationDate: dateDaysAgo(15),
    notes: "Portable ventilator pressure monitoring."
  }
];

// --------------------------------------
// USAGE HISTORY
// 25 records included to demonstrate pagination.
// --------------------------------------

const usageComponentIds = [
  "CMP-001",
  "CMP-002",
  "CMP-004",
  "CMP-006",
  "CMP-007",
  "CMP-009",
  "CMP-010",
  "CMP-011"
];

export const initialUsageHistory = Array.from(
  { length: 25 },
  (_, index) => {
    const componentId =
      usageComponentIds[index % usageComponentIds.length];

    const component = initialComponents.find(
      (item) => item.id === componentId
    );

    const usageDate = dateDaysAgo(index + 1);

    return {
      id: `USE-DEMO-${String(index + 1).padStart(3, "0")}`,
      componentId: component.id,
      componentName: component.name,
      usageCount: (index % 3) + 1,
      usageDate,
      recordedAt: new Date(
        `${usageDate}T10:00:00`
      ).toISOString()
    };
  }
);

// --------------------------------------
// CALIBRATION HISTORY
// --------------------------------------

export const initialCalibrationHistory = [
  {
    id: "CAL-DEMO-001",
    componentId: "CMP-001",
    componentName: "Air Pressure Sensor",
    calibrationDate: dateDaysAgo(35),
    previousUsage: 72,
    technician: "Arun Kumar",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-002",
    componentId: "CMP-002",
    componentName: "Oxygen Flow Sensor",
    calibrationDate: dateDaysAgo(20),
    previousUsage: 280,
    technician: "Priya Sharma",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-003",
    componentId: "CMP-003",
    componentName: "Pressure Transducer",
    calibrationDate: dateDaysAgo(175),
    previousUsage: 0,
    technician: "Rahul Verma",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-004",
    componentId: "CMP-004",
    componentName: "Flow Control Assembly",
    calibrationDate: dateDaysAgo(45),
    previousUsage: 150,
    technician: "Arun Kumar",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-005",
    componentId: "CMP-005",
    componentName: "ECG Sensor Module",
    calibrationDate: dateDaysAgo(100),
    previousUsage: 0,
    technician: "Priya Sharma",
    result: "Failed"
  },
  {
    id: "CAL-DEMO-006",
    componentId: "CMP-007",
    componentName: "Energy Measurement Module",
    calibrationDate: dateDaysAgo(95),
    previousUsage: 120,
    technician: "Rahul Verma",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-007",
    componentId: "CMP-008",
    componentName: "Conductivity Sensor",
    calibrationDate: dateDaysAgo(60),
    previousUsage: 0,
    technician: "Arun Kumar",
    result: "Passed"
  },
  {
    id: "CAL-DEMO-008",
    componentId: "CMP-010",
    componentName: "Syringe Drive Assembly",
    calibrationDate: dateDaysAgo(40),
    previousUsage: 310,
    technician: "Priya Sharma",
    result: "Passed"
  }
];
