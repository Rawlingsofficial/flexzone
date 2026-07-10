"use client";

import { useState } from "react";
import { Fault } from "@/lib/types";

interface EmailFormProps {
  data: {
    recipientEmail: string;
    fromName: string;
    fromEmail: string;
    refNumber: string;
    testCentre: string;
    testDate: string;
    testType: string;
    result: "Pass" | "Fail";
  };
  updateField: (field: string, value: string | "Pass" | "Fail") => void;
  handleRegenerateRef: () => void;
  faults: Fault[];
  setFaults: (v: Fault[]) => void;
}

export default function EmailForm({
  data,
  updateField,
  handleRegenerateRef,
  faults,
  setFaults,
}: EmailFormProps): JSX.Element {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const addFault = () => {
    setFaults([
      ...faults,
      { id: Math.random().toString(36).substr(2, 9), description: "", count: 0 },
    ]);
  };

  const removeFault = (id: string) => {
    setFaults(faults.filter((f) => f.id !== id));
  };

  const updateFault = (id: string, field: keyof Fault, value: string | number) => {
    setFaults(
      faults.map((f) => (f.id === id ? { ...f, [field]: value } : f))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!data.recipientEmail) newErrors.recipientEmail = "Recipient email is required";
    if (!data.testCentre) newErrors.testCentre = "Test centre is required";
    if (!data.testDate) newErrors.testDate = "Test date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setToast(null);

    try {
      const filteredFaults = faults
        .filter((f) => f.description.trim() !== "")
        .map(({ description, count }) => ({ description, count }));

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          faults: filteredFaults,
        }),
      });

      const resultData = await response.json();

      if (response.ok) {
        setToast({ message: "Email sent successfully", type: "success" });
      } else {
        setToast({
          message: resultData.error || "Failed to send email",
          type: "error",
        });
      }
    } catch (err: any) {
      setToast({ message: err.message || "An error occurred", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              Recipient Email
            </label>
            <input
              type="email"
              value={data.recipientEmail}
              onChange={(e) => updateField("recipientEmail", e.target.value)}
              placeholder="candidate@example.com"
              className={`w-full p-3 rounded-lg border-2 bg-white text-gray-900 focus:ring-4 focus:ring-blue-100 transition-all outline-none ${
                errors.recipientEmail ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.recipientEmail && (
              <p className="text-red-500 text-xs font-bold">{errors.recipientEmail}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              Test Ref Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={data.refNumber}
                readOnly
                className="flex-1 p-3 rounded-lg border-2 border-gray-100 bg-gray-50 text-gray-800 font-mono font-bold"
              />
              <button
                type="button"
                onClick={handleRegenerateRef}
                className="px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors font-bold text-xs"
              >
                GEN
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              From Name
            </label>
            <input
              type="text"
              value={data.fromName}
              onChange={(e) => updateField("fromName", e.target.value)}
              className="w-full p-3 rounded-lg border-2 border-gray-300 bg-white text-gray-900 focus:ring-4 focus:ring-blue-100 outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              From Email
            </label>
            <input
              type="email"
              value={data.fromEmail}
              onChange={(e) => updateField("fromEmail", e.target.value)}
              className="w-full p-3 rounded-lg border-2 border-gray-300 bg-white text-gray-900 focus:ring-4 focus:ring-blue-100 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              Test Centre
            </label>
            <input
              type="text"
              value={data.testCentre}
              onChange={(e) => updateField("testCentre", e.target.value)}
              placeholder="e.g. Cambridge"
              className={`w-full p-3 rounded-lg border-2 bg-white text-gray-900 focus:ring-4 focus:ring-blue-100 outline-none ${
                errors.testCentre ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.testCentre && (
              <p className="text-red-500 text-xs font-bold">{errors.testCentre}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
              Test Date
            </label>
            <input
              type="date"
              value={data.testDate}
              onChange={(e) => updateField("testDate", e.target.value)}
              className={`w-full p-3 rounded-lg border-2 bg-white text-gray-900 focus:ring-4 focus:ring-blue-100 outline-none ${
                errors.testDate ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.testDate && (
              <p className="text-red-500 text-xs font-bold">{errors.testDate}</p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-bold text-gray-700 uppercase tracking-tight">
            Category
          </label>
          <select
            value={data.testType}
            onChange={(e) => updateField("testType", e.target.value)}
            className="w-full p-3 rounded-lg border-2 border-gray-300 bg-white text-gray-900 font-bold"
          >
            <option>Car driving test (category B)</option>
            <option>Motorcycle test (category A)</option>
            <option>LGV / HGV test (category C)</option>
            <option>Bus / coach test (category D)</option>
          </select>
        </div>

        <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200 shadow-inner">
          <label className="text-sm font-extrabold text-gray-800 uppercase block text-center">
            Test Result
          </label>
          <div className="flex items-center justify-center gap-6">
            <span className={`text-lg font-black transition-opacity ${data.result === 'Fail' ? 'text-red-600 opacity-100' : 'text-gray-300 opacity-50'}`}>FAIL</span>
            <button
              type="button"
              onClick={() => updateField("result", data.result === "Pass" ? "Fail" : "Pass")}
              className={`relative inline-flex h-10 w-20 items-center rounded-full transition-all ring-offset-2 focus:ring-2 focus:ring-blue-500 ${
                data.result === "Pass" ? "bg-green-500 shadow-inner" : "bg-red-500 shadow-inner"
              }`}
            >
              <span
                className={`inline-block h-8 w-8 transform rounded-full bg-white shadow-lg transition-transform duration-200 ${
                  data.result === "Pass" ? "translate-x-11" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-lg font-black transition-opacity ${data.result === 'Pass' ? 'text-green-600 opacity-100' : 'text-gray-300 opacity-50'}`}>PASS</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center border-b-2 border-gray-100 pb-2">
            <h3 className="text-sm font-black text-gray-700 uppercase">Driving Faults</h3>
            <button
              type="button"
              onClick={addFault}
              className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-black border-2 border-blue-100 hover:bg-blue-100 transition-colors"
            >
              + ADD FAULT
            </button>
          </div>
          <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {faults.map((fault) => (
              <div key={fault.id} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="e.g. Speeding"
                  value={fault.description}
                  onChange={(e) => updateFault(fault.id, "description", e.target.value)}
                  className="flex-1 p-2 rounded border border-gray-300 bg-white text-gray-900 text-sm focus:border-blue-500 outline-none"
                />
                <input
                  type="number"
                  min="0"
                  value={fault.count}
                  onChange={(e) => updateFault(fault.id, "count", parseInt(e.target.value) || 0)}
                  className="w-16 p-2 rounded border border-gray-300 bg-white text-gray-900 text-sm font-bold"
                />
                <button
                  type="button"
                  onClick={() => removeFault(fault.id)}
                  className="text-red-500 hover:text-red-700 font-bold p-1"
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-4 px-6 rounded-xl font-black text-lg text-white shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "PROCESSING..." : "SEND TEST RESULT"}
        </button>

        {toast && (
          <div
            className={`p-4 rounded-lg text-sm font-black text-center shadow-lg border-b-4 ${
              toast.type === "success"
                ? "bg-green-50 text-green-800 border-green-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {toast.message}
          </div>
        )}
      </form>
    </div>
  );
}
