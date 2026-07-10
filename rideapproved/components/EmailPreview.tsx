"use client";

import EmailTemplate from "@/components/EmailTemplate";
import { Fault } from "@/lib/types";

interface EmailPreviewProps {
  refNumber: string;
  testCentre: string;
  testDate: string;
  testType: string;
  result: "Pass" | "Fail";
  faults: Fault[];
}

export default function EmailPreview({
  refNumber,
  testCentre,
  testDate,
  testType,
  result,
  faults,
}: EmailPreviewProps): JSX.Element {
  // Ensure we only pass description and count to the template
  const templateFaults = faults
    .filter((f) => f.description.trim() !== "")
    .map((f) => ({
      description: f.description,
      count: f.count,
    }));

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    // If it's already formatted (e.g. from the form submission logic), return it
    if (dateStr.includes(" ")) return dateStr;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="bg-gray-100 rounded-xl p-4 md:p-8 overflow-hidden border border-gray-200 shadow-inner min-h-[700px] flex items-start justify-center">
      <div className="lg:scale-100 scale-[0.7] md:scale-[0.85] origin-top transform transition-all duration-500 ease-out">
        <div className="bg-white shadow-2xl rounded-sm overflow-hidden border border-gray-300">
          <EmailTemplate
            refNumber={refNumber || "GENERATING..."}
            testCentre={testCentre || "[TEST CENTRE]"}
            testDate={formatDate(testDate) || "[TEST DATE]"}
            testType={testType}
            result={result}
            faults={templateFaults}
          />
        </div>
      </div>
    </div>
  );
}
