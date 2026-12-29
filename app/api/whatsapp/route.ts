import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const digits = (process.env.WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const fallbackEmail = (process.env.CONTACT_EMAIL ?? "").trim();
  const rawText = (request.nextUrl.searchParams.get("text") ?? "").trim().slice(0, 1000);

  let target: string;
  if (digits) {
    target = rawText
      ? `https://wa.me/${digits}?text=${encodeURIComponent(rawText)}`
      : `https://wa.me/${digits}`;
  } else if (fallbackEmail && fallbackEmail.includes("@")) {
    target = `mailto:${fallbackEmail}${rawText ? `?subject=${encodeURIComponent("Portfolio Question")}&body=${encodeURIComponent(rawText)}` : ""}`;
  } else {
    target = new URL("/#contact", request.nextUrl.origin).toString();
  }

  const res = NextResponse.redirect(target, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
