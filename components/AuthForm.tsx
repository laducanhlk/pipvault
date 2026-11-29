"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Info, Lock, Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandLogo";
import { useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label } from "@/components/ui";

const field =
  "w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-gold)]";

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.14-4.06 1.14-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l4-3.1z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l4 3.1C6.23 6.88 8.88 4.77 12 4.77z" />
    </svg>
  );
}

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const params = useSearchParams();
  const nextUrl = params.get("next") || "/";
  const { googleConfigured, loginWithGoogle } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";

  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const isRegister = mode === "register";

  const handleGoogle = async () => {
    if (!googleConfigured) {
      setNotice(
        "Google OAuth is ready to connect. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your .env.local file to enable live Google sign-in.",
      );
      return;
    }
    await loginWithGoogle(nextUrl);
  };

  const handleMagicLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNotice("Please enter a valid email address.");
      return;
    }
    setNotice(
      "Email magic-link sign-in requires configuring an Auth.js Email/Resend provider in production. All core calculators remain 100% free without logging in.",
    );
  };

  return (
    <div className="mx-auto max-w-md py-6">
      <div className="mb-6 text-center">
        <div className="mx-auto flex justify-center">
          <BrandMark size={38} />
        </div>
        <h1 className="font-serif mt-3 text-2xl font-semibold text-[var(--text-primary)]">
          {isRegister
            ? vi
              ? "Tạo tài khoản PipVault"
              : "Create your PipVault account"
            : vi
              ? "Đăng nhập vào PipVault"
              : "Sign in to PipVault"}
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {vi
            ? "Mọi công cụ tính toán đều miễn phí 100% không cần đăng nhập. Đăng nhập để đồng bộ Cloud & quản lý gói."
            : "Core calculators are 100% free without login. Sign in to sync Pro/Premium subscriptions and cloud history."}
        </p>
      </div>

      <Card className="space-y-4">
        <button
          type="button"
          onClick={handleGoogle}
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
        >
          <GoogleIcon />
          {vi ? "Tiếp tục với Google" : "Continue with Google"}
        </button>

        {!googleConfigured && (
          <div className="flex items-start gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            <Info size={14} className="mt-0.5 shrink-0 text-[var(--accent-gold)]" />
            <span>
              Auth.js Google Provider is wired and waiting for <code className="font-mono">GOOGLE_CLIENT_ID</code> &amp;{" "}
              <code className="font-mono">GOOGLE_CLIENT_SECRET</code> in <code className="font-mono">.env.local</code>.
            </span>
          </div>
        )}

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-[var(--border-subtle)]" />
          <span className="mx-3 shrink text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            or email magic link
          </span>
          <div className="flex-grow border-t border-[var(--border-subtle)]" />
        </div>

        <form onSubmit={handleMagicLink} noValidate className="space-y-3">
          <div>
            <Label htmlFor="auth-email">Email Address</Label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              placeholder="trader@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-gold)] py-2.5 text-sm font-medium text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
          >
            <Mail size={14} /> Send Magic Link
          </button>
        </form>

        {notice && (
          <div className="rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-canvas)] p-2.5 text-xs leading-relaxed text-[var(--text-body)]">
            {notice}
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
          <Lock size={12} />
          <span>No login required to use any PipVault calculator.</span>
        </div>
      </Card>

      <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-[var(--accent-gold)] hover:underline">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New to PipVault?{" "}
            <Link href="/register" className="font-medium text-[var(--accent-gold)] hover:underline">
              Create a free account
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
