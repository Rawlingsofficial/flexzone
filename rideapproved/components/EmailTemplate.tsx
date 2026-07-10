import React from "react";

interface Fault {
  description: string;
  count: number;
}

export interface EmailTemplateProps {
  refNumber: string;
  testCentre: string;
  testDate: string;
  testType: string;
  result: "Pass" | "Fail";
  faults: Fault[];
}

export default function EmailTemplate({
  refNumber,
  testCentre,
  testDate,
  testType,
  result,
  faults,
}: EmailTemplateProps): JSX.Element {
  const isPass = result === "Pass";

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
        fontSize: "16px",
        color: "#0b0c0c",
        lineHeight: "1.5",
      }}
    >
      {/* 2. GOV.UK header */}
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "16px 24px",
          borderBottom: "1px solid #b1b4b6",
        }}
      >
        <div style={{ display: "inline-block", verticalAlign: "middle" }}>
          <div
            style={{
              backgroundColor: "#000000",
              width: "28px",
              height: "28px",
              display: "inline-block",
              verticalAlign: "middle",
              marginRight: "8px",
              textAlign: "center",
              overflow: "hidden"
            }}
          >
            <img 
              src="/ukgov.JPG" 
              alt="GOV"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "contain"
              }}
            />
          </div>
          <span
            style={{
              color: "#1d70b8",
              fontWeight: "bold",
              fontSize: "24px",
              verticalAlign: "middle",
            }}
          >
            GOV.UK
          </span>
        </div>
      </div>

      {/* 3. Body */}
      <div style={{ backgroundColor: "#f3f2f1", padding: "24px" }}>
        {/* 4. DVSA block */}
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "16px",
            borderLeft: "4px solid #1d70b8",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              fontSize: "18px",
              marginBottom: "8px",
              display: "flex",
              alignItems: "center"
            }}
          >
            <img 
              src="/drivingtandard.JPG" 
              alt="DVSA"
              style={{
                width: "28px",
                height: "28px",
                marginRight: "10px",
                display: "inline-block",
                objectFit: "contain"
              }}
            />
            Driver & Vehicle Standards Agency
          </div>
          {/* 5. Reference number */}
          <div style={{ fontSize: "14px" }}>
            <span style={{ fontWeight: "bold" }}>
              Driving test reference number:
            </span>
            <br />
            {refNumber}
          </div>
        </div>

        {/* 6. Dear candidate */}
        <p style={{ margin: "16px 0", fontSize: "16px" }}>Dear candidate,</p>

        {/* 7. Result block */}
        <div
          style={{
            borderLeft: "4px solid #b1b4b6",
            paddingLeft: "12px",
            margin: "16px 0",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              fontSize: "22px",
              marginBottom: "8px",
            }}
          >
            Result: {result}
          </div>
          <div style={{ fontSize: "14px" }}>
            <span style={{ fontWeight: "bold" }}>Test type:</span> {testType}
            <br />
            <span style={{ fontWeight: "bold" }}>Test centre:</span> {testCentre}
            <br />
            <span style={{ fontWeight: "bold" }}>Date:</span> {testDate}
          </div>
        </div>

        {/* 8. Paragraphs */}
        <p>
          {isPass
            ? "Congratulations on passing your test."
            : "Unfortunately you did not pass your test."}
        </p>
        <p>
          To keep improving, it's important to understand any faults you made.
        </p>

        {/* 9. Faults list */}
        {faults.length > 0 && (
          <div style={{ marginTop: "24px" }}>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "16px",
                marginBottom: "8px",
              }}
            >
              Your driving faults
            </div>
            <ul style={{ paddingLeft: "20px", margin: "0" }}>
              {faults.map((fault, index) => (
                <li key={index} style={{ marginBottom: "4px" }}>
                  {fault.description}: {fault.count}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 10. hr */}
        <hr
          style={{
            border: "0",
            borderTop: "1px solid #b1b4b6",
            margin: "24px 0",
          }}
        />

        {/* 11. Bold message */}
        <p style={{ fontWeight: "bold" }}>
          {isPass ? "Congratulations!" : "Don't be disheartened."}
        </p>

        {/* 12. Understanding section */}
        <div style={{ marginTop: "16px" }}>
          <div style={{ fontWeight: "bold" }}>Understanding your result</div>
          <p style={{ margin: "8px 0" }}>Check our guide which explains:</p>
          <ul style={{ paddingLeft: "20px", margin: "0" }}>
            <li>What your result means</li>
            <li>What your driving faults were</li>
            <li>What to do next</li>
          </ul>
        </div>

        {/* 13. Sign-off */}
        <p style={{ marginTop: "24px", marginBottom: "0" }}>Kind regards,</p>
        <p style={{ margin: "0", fontWeight: "bold" }}>
          Driver & Vehicle Standards Agency (DVSA)
        </p>
        <a
          href="https://www.gov.uk/dvsa"
          style={{ color: "#1d70b8", textDecoration: "underline" }}
        >
          www.gov.uk/dvsa
        </a>

        {/* 14. hr */}
        <hr
          style={{
            border: "0",
            borderTop: "1px solid #b1b4b6",
            margin: "24px 0",
          }}
        />

        {/* 15. Footer */}
        <div style={{ color: "#6f777b", fontSize: "12px" }}>
          This is an automated message. Please do not reply to this email.
        </div>
      </div>
    </div>
  );
}
