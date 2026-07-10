export interface Fault {
  id: string;
  description: string;
  count: number;
}

export interface EmailTemplateProps {
  refNumber: string;
  testCentre: string;
  testDate: string;
  testType: string;
  result: "Pass" | "Fail";
  faults: Array<{ description: string; count: number }>;
}
