import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const form = await req.formData();
  const pw = String(form.get("password") ?? "");
  const token = process.env.ADMIN_TOKEN ?? "";
  if (token && pw === token) {
    const res = NextResponse.redirect(new URL("/admin", req.url));
    const isProd = process.env.NODE_ENV === "production";
    res.cookies.set("admin_session", "valid", { httpOnly: true, secure: isProd, sameSite: "lax", path: "/" });
    return res;
  }
  return NextResponse.redirect(new URL("/admin/login?error=invalid", req.url));
}