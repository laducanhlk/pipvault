import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getUserPlanFromDb, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ plan: "standard", cloudSynced: false });
  }
  const plan = await getUserPlanFromDb(email);
  return NextResponse.json({ plan, cloudSynced: isSupabaseConfigured });
}
