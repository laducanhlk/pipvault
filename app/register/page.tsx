import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register a free PipVault account with email or Google to save risk profiles and upgrade to Pro or Premium.",
  alternates: { canonical: "/register" },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-xs text-[var(--text-muted)]">Loading...</div>}>
      <AuthForm mode="register" />
    </Suspense>
  );
}
