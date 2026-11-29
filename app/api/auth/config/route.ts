import { NextResponse } from "next/server";
import { isGoogleOAuthConfigured } from "@/auth";

export async function GET() {
  return NextResponse.json({
    googleConfigured: isGoogleOAuthConfigured,
  });
}
