import { useEffect, useMemo, useState } from "react";
import {
  Activity, Bell, CalendarCheck, ClipboardList, LayoutDashboard,
  Monitor, Settings, Stethoscope, History as HistoryIcon
} from "lucide-react";
import Dashboard from "./modules/Dashboard";
import Devices from "./modules/Devices";
import Components from "./modules/Components";
import UsageTracking from "./modules/UsageTracking";
import Calibration from "./modules/Calibration";
import Notifications from "./modules/Notifications";
import History from "./modules/History";
import { loadAppData, saveAppData } from "./services/storage";
import {
  initialDevices, initialComponents, initialUsageHistory,
  initialCalibrationHistory
} from "./data/seedData";
import { getCalibrationStatus } from "./services/calibration";

const defaults = {
  devices: initialDevices,
  components: initialComponents,
  usageHistory: initialUsageHistory,
  calibrationHistory: initialCalibrationHistory
};

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "devices", label: "Devices", icon: Monitor },
  { id: "components", label: "Components", icon: Activity },
  { id: "usage", label: "Usage tracking", icon: ClipboardList },
  { id: "calibration", label: "Calibration", icon: CalendarCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "history", label: "History & reports", icon: HistoryIcon }
];

export default function App() {
  // Load saved records once when the app starts.
  const [data, setData] = useState(() => loadAppData(defaults));
  const [activePage, setActivePage] = useState("dashboard");

  // Persist all application data whenever any collection changes.
  useEffect(() => {
    saveAppData(data);
  }, [data]);

  const setCollection = (key, value) => {
    setData((current) => ({ ...current, [key]: value }));
  };

  // Count active alerts for the sidebar notification badge.
  const notificationCount = useMemo(() =>
    data.components.filter((component) =>
      getCalibrationStatus(component).status !== "Normal"
    ).length
  , [data.components]);

  // Prevent accidental device deletion while components still reference it.
  const devicesWithComponentInfo = data.devices.map((device) => ({
    ...device,
    hasComponents: data.components.some((component) => component.deviceId === device.id)
  }));

  function renderPage() {
    switch (activePage) {
      case "devices":
        return <Devices devices={devicesWithComponentInfo} setDevices={(value) => setCollection("devices", value)} />;
      case "components":
        return <Components devices={data.devices} components={data.components} setComponents={(value) => setCollection("components", value)} />;
      case "usage":
        return <UsageTracking components={data.components} setComponents={(value) => setCollection("components", value)} usageHistory={data.usageHistory} setUsageHistory={(value) => setCollection("usageHistory", value)} />;
      case "calibration":
        return <Calibration components={data.components} setComponents={(value) => setCollection("components", value)} calibrationHistory={data.calibrationHistory} setCalibrationHistory={(value) => setCollection("calibrationHistory", value)} />;
      case "notifications":
        return <Notifications components={data.components} devices={data.devices} />;
      case "history":
        return <History usageHistory={data.usageHistory} calibrationHistory={data.calibrationHistory} />;
      default:
        return <Dashboard devices={data.devices} components={data.components} />;
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Stethoscope size={22} /></div>
          <div><strong>MedCal Track</strong><small>Device management</small></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${activePage === item.id ? "active" : ""}`} onClick={() => setActivePage(item.id)}>
              <Icon size={18} /><span>{item.label}</span>
              {item.id === "notifications" && notificationCount > 0 && <b className="nav-count">{notificationCount}</b>}
            </button>;
          })}
        </nav>
        <div className="sidebar-footer"><Settings size={16} /><span>Frontend prototype</span></div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <span>Medical Device Calibration System</span>
          <span className="local-tag"><span className="online-dot" /> Local browser storage</span>
        </header>
        {renderPage()}
        <footer className="app-footer">Prototype only • Do not use as the sole source for clinical calibration compliance.</footer>
      </main>
    </div>
  );
}