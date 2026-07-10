import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/render";
import EmailTemplate from "@/components/EmailTemplate";
import React from "react";

interface Fault {
  description: string;
  count: number;
}

interface RequestBody {
  recipientEmail: string;
  fromName: string;
  fromEmail: string;
  refNumber: string;
  testCentre: string;
  testDate: string;
  testType: string;
  result: "Pass" | "Fail";
  faults: Fault[];
}

export async function POST(req: NextRequest) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body: RequestBody = await req.json();
    
    const {
      recipientEmail,
      fromName,
      fromEmail,
      refNumber,
      testCentre,
      testDate,
      testType,
      result,
      faults,
    } = body;

    // In Next.js 15 and React 19, @react-email/render returns a Promise<string>
    // We use React.createElement to avoid JSX-in-TS parsing errors if the environment is strict
    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const host = req.headers.get("host");
    const baseUrl = `${protocol}://${host}`;

    const html = await render(
      React.createElement(EmailTemplate, {
        refNumber,
        testCentre,
        testDate,
        testType,
        result,
        faults,
        baseUrl,
      })
    );

    const { data, error } = await resend.emails.send({
      from: `${fromName} <${fromEmail}>`,
      to: recipientEmail,
      subject: "Your driving test result",
      html: html,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
