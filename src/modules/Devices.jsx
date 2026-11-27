import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Modal from "../components/Modal";
import { createId } from "../utils/id";

const emptyForm = { name: "", serialNumber: "", manufacturer: "", department: "" };

export default function Devices({ devices, setDevices }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function addDevice(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.serialNumber.trim()) return;
    setDevices([...devices, { ...form, id: createId("DEV"), status: "Active" }]);
    setForm(emptyForm);
    setShowForm(false);
  }

  function removeDevice(device) {
    // The app prevents deleting a device that still owns components.
    if (device.hasComponents) {
      alert("Remove or reassign this device's components before deleting it.");
      return;
    }
    if (window.confirm(`Delete ${device.name}?`)) {
      setDevices(devices.filter((item) => item.id !== device.id));
    }
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div><h1>Devices</h1><p className="muted">Register and manage medical equipment.</p></div>
        <button className="primary-button" onClick={() => setShowForm(true)}><Plus size={17} /> Add device</button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Device</th><th>Serial number</th><th>Manufacturer</th><th>Department</th><th>Action</th></tr></thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.id}>
                  <td><strong>{device.name}</strong><small className="table-sub">{device.id}</small></td>
                  <td>{device.serialNumber}</td><td>{device.manufacturer || "—"}</td><td>{device.department || "—"}</td>
                  <td><button className="icon-button danger-text" title="Delete device" onClick={() => removeDevice(device)}><Trash2 size={17} /></button></td>
                </tr>
              ))}
              {devices.length === 0 && <tr><td colSpan="5" className="empty-state">No devices registered yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showForm && <Modal title="Add medical device" onClose={() => setShowForm(false)}>
        <form className="form-grid" onSubmit={addDevice}>
          <label>Device name *<input name="name" value={form.name} onChange={updateField} required /></label>
          <label>Serial number *<input name="serialNumber" value={form.serialNumber} onChange={updateField} required /></label>
          <label>Manufacturer<input name="manufacturer" value={form.manufacturer} onChange={updateField} /></label>
          <label>Department<input name="department" value={form.department} onChange={updateField} /></label>
          <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button">Save device</button></div>
        </form>
      </Modal>}
    </div>
  );
}