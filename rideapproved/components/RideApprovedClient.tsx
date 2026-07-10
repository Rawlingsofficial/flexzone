"use client";

import { useState, useEffect, useCallback } from "react";
import EmailForm from "@/components/EmailForm";
import EmailPreview from "@/components/EmailPreview";
import { generateRef } from "@/lib/generateRef";
import { Fault } from "@/lib/types";

export default function RideApprovedClient(): JSX.Element {
  // Centralized state for all email data
  const [emailData, setEmailData] = useState({
    recipientEmail: "",
    fromName: "Driver & Vehicle Standards Agency",
    fromEmail: "noreply@dvsa.gov.uk",
    refNumber: "",
    testCentre: "",
    testDate: "",
    testType: "Car driving test (category B)",
    result: "Pass" as "Pass" | "Fail",
  });

  const [faults, setFaults] = useState<Fault[]>([
    { id: "1", description: "", count: 0 },
  ]);

  // Initial generation on mount (React 19 pattern)
  useEffect(() => {
    setEmailData(prev => ({ ...prev, refNumber: generateRef() }));
  }, []);

  const handleUpdateField = useCallback((field: string, value: string | "Pass" | "Fail") => {
    setEmailData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleRegenerateRef = useCallback(() => {
    setEmailData(prev => ({ ...prev, refNumber: generateRef() }));
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Form Column */}
      <section className="order-2 lg:order-1">
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">
          Email Details
        </h2>
        <EmailForm
          data={emailData}
          updateField={handleUpdateField}
          handleRegenerateRef={handleRegenerateRef}
          faults={faults}
          setFaults={setFaults}
        />
      </section>

      {/* Preview Column */}
      <section className="order-1 lg:order-2 lg:sticky lg:top-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">
          Live Email Preview
        </h2>
        <EmailPreview
          refNumber={emailData.refNumber}
          testCentre={emailData.testCentre}
          testDate={emailData.testDate}
          testType={emailData.testType}
          result={emailData.result}
          faults={faults}
        />
      </section>
    </div>
  );
}
