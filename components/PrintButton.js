"use client";

export default function PrintButton() {
  return (
    <button type="button" className="print-btn" onClick={() => window.print()}>
      Download as PDF
    </button>
  );
}
