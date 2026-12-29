import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const email = (process.env.CONTACT_EMAIL ?? "").trim();
  const subject = (request.nextUrl.searchParams.get("subject") ?? "").trim().slice(0, 200);
  const body = (request.nextUrl.searchParams.get("body") ?? "").trim().slice(0, 1000);

  let target: string;
  if (email && email.includes("@")) {
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const qs = params.toString();
    target = `mailto:${email}${qs ? `?${qs}` : ""}`;
  } else {
    target = new URL("/#contact", request.nextUrl.origin).toString();
  }

  const res = NextResponse.redirect(target, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
