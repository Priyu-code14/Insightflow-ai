import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/auth/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  // Only known destinations, to avoid open redirects.
  const next = request.nextUrl.searchParams.get("next") === "/reset-password" ? "/reset-password" : "/dashboard";
  const supabase = await createClient();
  const ok = code && supabase ? !(await supabase.auth.exchangeCodeForSession(code)).error : false;
  return NextResponse.redirect(new URL(ok ? next : "/login", request.url));
}
