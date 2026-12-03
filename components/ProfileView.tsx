"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Crown, RefreshCw, User } from "lucide-react";
import { profileStorageKey, useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, Select } from "@/components/ui";
import type { Currency } from "@/lib/format";

const field =
  "luxury-input w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none";

type StoredProfile = {
  displayName: string;
  country: string;
  broker: string;
  defaultCurrency: Currency;
  defaultRisk: string;
  bio: string;
};

const EMPTY_PROFILE: StoredProfile = {
  displayName: "",
  country: "Vietnam",
  broker: "",
  defaultCurrency: "USD",
  defaultRisk: "1",
  bio: "",
};

export default function ProfileView() {
  const { user, ready, updateDisplayName, refreshPlan } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";
  const [profile, setProfile] = useState<StoredProfile>(EMPTY_PROFILE);
  const [savedMsg, setSavedMsg] = useState(false);
  const [refreshingPlan, setRefreshingPlan] = useState(false);

  useEffect(() => {
    if (!user?.email) return;
    try {
      const raw = localStorage.getItem(profileStorageKey(user.email));
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProfile>;
        setProfile({
          ...EMPTY_PROFILE,
          displayName: parsed.displayName || user.name,
          country: parsed.country ?? "Vietnam",
          broker: parsed.broker ?? "",
          defaultCurrency: parsed.defaultCurrency ?? "USD",
          defaultRisk: parsed.defaultRisk ?? "1",
          bio: parsed.bio ?? "",
        });
      } else {
        setProfile({ ...EMPTY_PROFILE, displayName: user.name });
      }
    } catch {
      setProfile({ ...EMPTY_PROFILE, displayName: user.name });
    }
  }, [user?.email, user?.name]);

  const persist = (next: StoredProfile) => {
    setProfile(next);
    if (user?.email) {
      localStorage.setItem(profileStorageKey(user.email), JSON.stringify(next));
    }
  };

  if (!ready) {
    return (
      <div className="py-12 text-center text-xs text-[var(--text-muted)]">
        {vi ? "Đang tải hồ sơ..." : "Loading profile..."}
      </div>
    );
  }

  if (!user) {
    return (
      <Card className="mx-auto max-w-md py-8 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md border border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--accent-gold)]">
          <User size={18} />
        </div>
        <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
          {vi ? "Đăng nhập để quản lý hồ sơ cá nhân" : "Sign in to manage your profile"}
        </h2>
        <p className="mt-1.5 text-xs text-[var(--text-muted)]">
          {vi
            ? "Đăng nhập bằng tài khoản Google để chỉnh sửa thông tin cá nhân, cài đặt rủi ro mặc định và xem trạng thái gói thành viên."
            : "Sign in with your Google account to edit personal details, trading preferences, and check your subscription status."}
        </p>
        <Link
          href="/login?next=/profile"
          className="luxury-btn-gold mt-5 inline-flex items-center justify-center rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
        >
          {vi ? "Đăng nhập bằng Google" : "Sign In with Google"}
        </Link>
      </Card>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = profile.displayName.trim() || user.name;
    const next = { ...profile, displayName: cleanedName };
    persist(next);
    updateDisplayName(cleanedName);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleRefreshPlan = async () => {
    setRefreshingPlan(true);
    try {
      await refreshPlan();
    } finally {
      setRefreshingPlan(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Left 2 Columns: Personal Info & Trading Defaults */}
      <div className="space-y-5 lg:col-span-2">
        <Card>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Thông Tin Cá Nhân & Cài Đặt Mặc Định" : "Personal Information & Trading Defaults"}
            </h2>
            {savedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#089981]">
                <CheckCircle2 size={13} /> {vi ? "Đã lưu" : "Saved"}
              </span>
            )}
          </div>

          <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="prof-name">{vi ? "Tên Hiển Thị" : "Display Name"}</Label>
                <input
                  id="prof-name"
                  type="text"
                  value={profile.displayName}
                  onChange={(e) => setProfile((p) => ({ ...p, displayName: e.target.value }))}
                  className={field}
                />
              </div>
              <div>
                <Label htmlFor="prof-email">{vi ? "Email Tài Khoản (Google)" : "Account Email (Google)"}</Label>
                <input
                  id="prof-email"
                  type="email"
                  value={user.email}
                  disabled
                  className={`${field} cursor-not-allowed opacity-60`}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="prof-country">{vi ? "Quốc Gia / Khu Vực" : "Country / Region"}</Label>
                <input
                  id="prof-country"
                  type="text"
                  placeholder="Vietnam"
                  value={profile.country}
                  onChange={(e) => setProfile((p) => ({ ...p, country: e.target.value }))}
                  className={field}
                />
              </div>
              <div>
                <Label htmlFor="prof-broker">{vi ? "Sàn Giao Dịch / Quỹ Prop Chính" : "Primary Broker / Prop Firm"}</Label>
                <input
                  id="prof-broker"
                  type="text"
                  placeholder={vi ? "VD: Ghi chú nền tảng / tài khoản giao dịch" : "e.g., Your trading platform or desk note"}
                  value={profile.broker}
                  onChange={(e) => setProfile((p) => ({ ...p, broker: e.target.value }))}
                  className={field}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="prof-curr">{vi ? "Tiền Tệ Tài Khoản Mặc Định" : "Default Account Currency"}</Label>
                <Select
                  id="prof-curr"
                  value={profile.defaultCurrency}
                  onChange={(v) => setProfile((p) => ({ ...p, defaultCurrency: v as Currency }))}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="VND">VND (₫)</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="prof-risk">{vi ? "Rủi Ro Mặc Định / Lệnh (%)" : "Default Risk % per Trade"}</Label>
                <Select
                  id="prof-risk"
                  value={profile.defaultRisk}
                  onChange={(v) => setProfile((p) => ({ ...p, defaultRisk: v }))}
                >
                  <option value="0.25">0.25%</option>
                  <option value="0.5">0.5%</option>
                  <option value="1">1.0%</option>
                  <option value="2">2.0%</option>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="prof-bio">{vi ? "Ghi Chú Giao Dịch / Giới Thiệu" : "Trading Notes / Bio"}</Label>
              <textarea
                id="prof-bio"
                rows={3}
                placeholder={
                  vi
                    ? "VD: Giao dịch XAU/USD & EUR/USD phiên Âu và Mỹ, quản lý rủi ro 1%/lệnh"
                    : "e.g., London & NY session XAU/USD & EUR/USD intraday trader"
                }
                value={profile.bio}
                onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                className={field}
              />
            </div>

            <button
              type="submit"
              className="luxury-btn-gold cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              {vi ? "Lưu Thay Đổi Hồ Sơ" : "Save Profile Changes"}
            </button>
          </form>
        </Card>
      </div>

      {/* Right Column: Account & Subscription Summary */}
      <div className="space-y-4">
        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={user.name}
                className="h-11 w-11 rounded-[4px] border border-[var(--border-subtle)] object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[var(--accent-gold)] text-sm font-bold text-[var(--accent-gold-ink)]">
                {user.avatarInitials}
              </div>
            )}
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-[var(--text-primary)]">{user.name}</div>
              <div className="truncate text-xs text-[var(--text-muted)]">{user.email}</div>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {vi ? "Gói Thành Viên Hiện Tại" : "Current Subscription"}
              </span>
              <button
                type="button"
                onClick={handleRefreshPlan}
                disabled={refreshingPlan}
                title={vi ? "Kiểm tra lại trạng thái gói" : "Refresh subscription status"}
                className="inline-flex cursor-pointer items-center gap-1 text-[11px] text-[var(--accent-gold)] hover:underline disabled:opacity-50"
              >
                <RefreshCw size={11} className={refreshingPlan ? "animate-spin" : ""} />
                {vi ? "Cập nhật" : "Refresh"}
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Crown size={15} className="text-[var(--accent-gold)]" />
                <span className="text-sm font-semibold capitalize text-[var(--text-primary)]">
                  {vi ? `Gói ${user.plan}` : `${user.plan} Plan`}
                </span>
              </div>
              <span className="font-num text-xs text-[var(--text-muted)]">
                {user.plan === "standard"
                  ? vi
                    ? "$0/tháng"
                    : "$0/mo"
                  : user.plan === "pro"
                    ? vi
                      ? "$14.99/tháng"
                      : "$14.99/mo"
                    : vi
                      ? "$29/tháng"
                      : "$29/mo"}
              </span>
            </div>
            <Link
              href="/pricing"
              className="luxury-btn-gold mt-3 block w-full rounded-[4px] bg-[var(--accent-gold)] py-2 text-center text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              {vi ? "Nâng Cấp Hoặc Quản Lý Gói" : "Upgrade or Manage Plan"}
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
