import { addDays, daysBetween, todayString } from "../utils/date";

// Returns the component's current calibration status.
// Calibration is due if ANY enabled calibration condition is reached.
export function getCalibrationStatus(component) {
  const mode = component.calibrationMode || "combined";
  const usageEnabled = mode === "usage" || mode === "combined";
  const timeEnabled = mode === "time" || mode === "combined";

  const usagePercent =
    usageEnabled && Number(component.maximumUsage) > 0
      ? (Number(component.currentUsage) / Number(component.maximumUsage)) * 100
      : null;

  const nextCalibrationDate = timeEnabled
    ? addDays(component.lastCalibrationDate, Number(component.calibrationIntervalDays))
    : null;

  const daysRemaining = nextCalibrationDate
    ? daysBetween(todayString(), nextCalibrationDate)
    : null;

  const usageDue = usageEnabled &&
    Number(component.maximumUsage) > 0 &&
    Number(component.currentUsage) >= Number(component.maximumUsage);

  const timeDue = timeEnabled &&
    nextCalibrationDate &&
    daysRemaining <= 0;

  const usageCritical = usagePercent !== null &&
    usagePercent >= Number(component.criticalUsagePercent || 90);

  const usageWarning = usagePercent !== null &&
    usagePercent >= Number(component.warningUsagePercent || 80);

  // Date warnings: critical within 3 days, warning within 7 days.
  const timeCritical = daysRemaining !== null && daysRemaining > 0 && daysRemaining <= 3;
  const timeWarning = daysRemaining !== null && daysRemaining > 3 && daysRemaining <= 7;

  let status = "Normal";
  if (usageDue || timeDue) status = "Calibration Required";
  else if (usageCritical || timeCritical) status = "Critical";
  else if (usageWarning || timeWarning) status = "Warning";

  return {
    status,
    usagePercent,
    nextCalibrationDate,
    daysRemaining,
    usageDue: Boolean(usageDue),
    timeDue: Boolean(timeDue)
  };
}

// Validates the calibration configuration before a component is saved.
export function validateCalibrationConfig(component) {
  const mode = component.calibrationMode;
  if (!["usage", "time", "combined"].includes(mode)) {
    return "Choose a valid calibration mode.";
  }
  if ((mode === "usage" || mode === "combined") && Number(component.maximumUsage) <= 0) {
    return "Maximum usage must be greater than zero.";
  }
  if ((mode === "time" || mode === "combined") && Number(component.calibrationIntervalDays) <= 0) {
    return "Calibration interval must be greater than zero days.";
  }
  return "";
}