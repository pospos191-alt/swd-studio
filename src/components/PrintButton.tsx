"use client";
export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className="btn btn-ghost">พิมพ์ / บันทึก PDF</button>;
}
