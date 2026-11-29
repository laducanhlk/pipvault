import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { checkRateLimit } from "@/lib/security";
import { getUserPlanFromDb } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const limited = checkRateLimit(req, "api:user:plan", 30, 60_000);
  if (limited) return limited;

  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ plan: "standard" });
  }
  const plan = await getUserPlanFromDb(email);
  return NextResponse.json({ plan });
}
