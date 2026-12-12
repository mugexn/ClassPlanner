import { useState } from "react";
import { Printer } from "lucide-react";
import Modal from "./ui/Modal";
import Field from "./ui/Field";
import Btn from "./ui/Button";

const STORAGE_KEY = "dtr_print_details";

const DEFAULT_DETAILS = {
  name: "",
  position: "",
  college: "",
  dean: "",
};

// Asks for employee details before printing the Service Report.
export default function PrintDetailsForm({
  details,
  monthLabel,
  onPrint,
  onClose,
}) {
  const [f, setF] = useState(() => {
    let stored = {};

    try {
      stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );
    } catch {
      stored = {};
    }

    return {
      ...DEFAULT_DETAILS,
      ...stored,
      ...(details || {}),
    };
  });

  const set = (key, value) => {
    setF((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Remember employee details on this device.
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(f)
      );
    } catch (error) {
      console.error("Could not save print details:", error);
    }

    // Pass details to Dtr.jsx.
    onPrint(f);
  };

  return (
    <Modal
      title="Print Service Report"
      onClose={onClose}
    >
      <form
        className="space-y-3"
        onSubmit={handleSubmit}
      >
        {/* EMPLOYEE NAME */}
        <Field label="Employee name">
          <input
            required
            className="input-field"
            placeholder="Full name"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>

        {/* POSITION */}
        <Field label="Position">
          <input
            className="input-field"
            placeholder="e.g. Instructor I"
            value={f.position}
            onChange={(e) => set("position", e.target.value)}
          />
        </Field>

        {/* COLLEGE */}
        <Field label="College">
          <input
            className="input-field"
            placeholder="e.g. College of Science"
            value={f.college}
            onChange={(e) => set("college", e.target.value)}
          />
        </Field>

        {/* DEAN */}
        <Field label="Dean">
          <input
            className="input-field"
            placeholder="Name of the dean"
            value={f.dean}
            onChange={(e) => set("dean", e.target.value)}
          />
        </Field>

        <p className="text-xs text-slate-500">
          The report is for <b>{monthLabel}</b>, the month
          shown in the DTR. Your employee details will be
          remembered on this device for your next print.
        </p>

        {/* PRINT BUTTON */}
        <Btn
          type="submit"
          className="w-full"
        >
          <Printer size={16} />
          Print
        </Btn>
      </form>
    </Modal>
  );
}
