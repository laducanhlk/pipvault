"use client";

import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type PlanTier = "standard" | "pro" | "premium";
export type BillingCycle = "monthly" | "annual";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  plan: PlanTier;
  avatarInitials: string;
};

type AuthContextValue = {
  user: UserProfile | null;
  ready: boolean;
  googleConfigured: boolean;
  loginWithGoogle: (callbackUrl?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateDisplayName: (name: string) => void;
  refreshPlan: () => Promise<PlanTier>;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  ready: false,
  googleConfigured: false,
  loginWithGoogle: async () => {},
  logout: async () => {},
  updateDisplayName: () => {},
  refreshPlan: async () => "standard",
});

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "PV";

export const profileStorageKey = (email: string) => `pipvault_profile_${email.toLowerCase()}`;

function AuthBridge({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [googleConfigured, setGoogleConfigured] = useState(false);
  const [customName, setCustomName] = useState<string | null>(null);
  const [dbPlan, setDbPlan] = useState<PlanTier>("standard");

  const sessionEmail = session?.user?.email ?? null;

  useEffect(() => {
    let active = true;
    fetch("/api/auth/config")
      .then((r) => (r.ok ? r.json() : { googleConfigured: false }))
      .then((d: { googleConfigured?: boolean }) => {
        if (active) setGoogleConfigured(Boolean(d.googleConfigured));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const refreshPlan = useCallback(async (): Promise<PlanTier> => {
    if (!sessionEmail) {
      setDbPlan("standard");
      return "standard";
    }
    try {
      const r = await fetch("/api/user/plan", { cache: "no-store" });
      const d = (r.ok ? await r.json() : { plan: "standard" }) as { plan?: PlanTier };
      if (d.plan === "pro" || d.plan === "premium" || d.plan === "standard") {
        setDbPlan(d.plan);
        return d.plan;
      }
    } catch {
      // ignore transient network errors
    }
    return "standard";
  }, [sessionEmail]);

  useEffect(() => {
    if (!sessionEmail) {
      setCustomName(null);
      setDbPlan("standard");
      return;
    }
    try {
      const raw = localStorage.getItem(profileStorageKey(sessionEmail));
      if (raw) {
        const parsed = JSON.parse(raw) as { displayName?: string };
        if (parsed.displayName?.trim()) setCustomName(parsed.displayName.trim());
      }
    } catch {
      // ignore
    }
    void refreshPlan();

    const onFocus = () => {
      void refreshPlan();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [sessionEmail, refreshPlan]);

  const updateDisplayName = useCallback((name: string) => {
    setCustomName(name.trim() || null);
  }, []);

  const effectiveName = customName || session?.user?.name || sessionEmail?.split("@")[0] || "Trader";

  const user: UserProfile | null = sessionEmail
    ? {
        id: sessionEmail,
        name: effectiveName,
        email: sessionEmail,
        image: session?.user?.image,
        plan: dbPlan,
        avatarInitials: initialsOf(effectiveName),
      }
    : null;

  const loginWithGoogle = async (callbackUrl = "/") => {
    if (!googleConfigured) return;
    await signIn("google", { callbackUrl });
  };

  const logout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        ready: status !== "loading",
        googleConfigured,
        loginWithGoogle,
        logout,
        updateDisplayName,
        refreshPlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider refetchOnWindowFocus={false}>
      <AuthBridge>{children}</AuthBridge>
    </SessionProvider>
  );
}

export const useAuth = () => useContext(AuthContext);
