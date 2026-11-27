/* AI MedCare Standalone Client API & Telemetry Helpers */

window.AIMED_API_BASE = "http://localhost:3001/api";
window.AIMED_STORAGE_EQ = "ai_medcare_equipment_fleet_v3";
window.AIMED_STORAGE_WO = "ai_medcare_work_orders_v3";

window.AIMED_DEFAULT_EQUIPMENT = [
  {
    id: "EQ-104",
    name: "Intensive Patient Vital Monitor",
    dept: "ICU - Ward 4",
    category: "icu",
    type: "Patient Monitor",
    status: "Operational",
    health: 96,
    temp: 22.4,
    vibration: 0.12,
    hours: 1420,
    errors: 0,
    lastService: "2026-08-15",
    image: "images/patients_monitor.png",
    spec: "Multi-parameter 15-inch ECG/SpO2/NIBP Monitor",
    desc: "Monitors real-time heart rate, blood pressure, and oxygen saturation for critical ICU patients."
  },
  {
    id: "EQ-208",
    name: "Servo-Air ICU Mechanical Ventilator",
    dept: "ICU - Unit 12",
    category: "icu",
    type: "Ventilator",
    status: "Monitor",
    health: 74,
    temp: 28.1,
    vibration: 0.85,
    hours: 3840,
    errors: 2,
    lastService: "2026-06-10",
    image: "images/ventilator.png",
    spec: "Turbine-driven lung ventilator with flow sensors",
    desc: "Provides continuous mechanical ventilation support. Sensor drift detected during recent 24h cycle."
  },
  {
    id: "EQ-302",
    name: "Digital Radiography X-Ray & CT System",
    dept: "Radiology - Bay 2",
    category: "radiology",
    type: "X-Ray / CT System",
    status: "Attention",
    health: 45,
    temp: 34.2,
    vibration: 1.45,
    hours: 5600,
    errors: 5,
    lastService: "2026-04-02",
    image: "images/imaging_system.png",
    spec: "High-frequency 80kW X-ray generator & detector tube",
    desc: "Tube anode thermal load exceeding baseline. Maintenance inspection advised within 7 days."
  },
  {
    id: "EQ-411",
    name: "Volumetric Infusion Smart Pump",
    dept: "Surgical - OR 3",
    category: "surgery",
    type: "Infusion Pump",
    status: "Operational",
    health: 98,
    temp: 21.0,
    vibration: 0.05,
    hours: 890,
    errors: 0,
    lastService: "2026-09-01",
    image: "images/infusion_pump.png",
    spec: "Micro-stepper infusion pump with bubble detector",
    desc: "Delivers precision intravenous medication with anti-free flow safety locks."
  },
  {
    id: "EQ-505",
    name: "12-Lead Digital ECG Machine",
    dept: "Cardiology - Rm 101",
    category: "cardiology",
    type: "ECG Machine",
    status: "Operational",
    health: 91,
    temp: 23.5,
    vibration: 0.18,
    hours: 2150,
    errors: 1,
    lastService: "2026-07-20",
    image: "images/ecg_machine.png",
    spec: "High-resolution 12-channel electrocardiograph",
    desc: "Records cardiac electrical activity. Thermal printer calibration verified."
  },
  {
    id: "EQ-612",
    name: "Anesthesia Delivery Workstation",
    dept: "Surgical - OR 1",
    category: "surgery",
    type: "Anesthesia System",
    status: "Monitor",
    health: 81,
    temp: 26.3,
    vibration: 0.42,
    hours: 4120,
    errors: 1,
    lastService: "2026-05-18",
    image: "images/anesthesia_workstation.png",
    spec: "Closed-circuit anesthesia machine with vaporizer",
    desc: "Gas mixing and vaporizer pressure monitored in normal operating range."
  }
];

window.AIMED_DEFAULT_WORK_ORDERS = [
  {
    id: 2,
    equipmentId: "EQ-208",
    equipmentName: "Servo-Air ICU Mechanical Ventilator",
    technician: "Eng. Priya Nair",
    priority: "high",
    status: "In Progress",
    notes: "Flow sensor drift noticed over 24h cycle. Replace O2 cell and recalibrate turbine flow.",
    scheduledDate: "2026-11-29"
  },
  {
    id: 1,
    equipmentId: "EQ-302",
    equipmentName: "Digital Radiography X-Ray & CT System",
    technician: "Dr. A. Sharma (Biomedical Lead)",
    priority: "critical",
    status: "Open",
    notes: "Tube anode thermal load exceeding baseline. Schedule immediate cooling jacket and calibration check.",
    scheduledDate: "2026-11-28"
  }
];

window.resolveEquipmentImage = function (img, type = "") {
  const clean = (img || "").replace(/^\/+/, "");
  const lowerImg = clean.toLowerCase();
  const t = (type || "").toLowerCase();
  if (lowerImg.includes("ventilator") || t.includes("ventilator")) return "images/ventilator.png";
  if (lowerImg.includes("x-ray") || lowerImg.includes("imaging") || lowerImg.includes("ct") || t.includes("x-ray") || t.includes("ct") || t.includes("imaging")) return "images/imaging_system.png";
  if (lowerImg.includes("infusion") || lowerImg.includes("pump") || t.includes("infusion") || t.includes("pump")) return "images/infusion_pump.png";
  if (lowerImg.includes("ecg") || lowerImg.includes("cardio") || t.includes("ecg") || t.includes("cardio")) return "images/ecg_machine.png";
  if (lowerImg.includes("anesthesia") || t.includes("anesthesia")) return "images/anesthesia_workstation.png";
  if (clean) return clean;
  return "images/patients_monitor.png";
};
