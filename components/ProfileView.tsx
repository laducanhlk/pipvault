"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Crown,
  Lock,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  User,
} from "lucide-react";
import { profileStorageKey, useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, Select } from "@/components/ui";
import type { Currency } from "@/lib/format";

const field =
  "w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-gold)]";

type CardBrand = "Visa" | "Mastercard" | "Amex" | "Card";

type SavedCard = {
  id: string;
  brand: CardBrand;
  last4: string;
  holder: string;
  expiry: string;
  isDefault: boolean;
};

type StoredProfile = {
  displayName: string;
  country: string;
  broker: string;
  defaultCurrency: Currency;
  defaultRisk: string;
  bio: string;
  cards: SavedCard[];
};

const EMPTY_PROFILE: StoredProfile = {
  displayName: "",
  country: "Vietnam",
  broker: "",
  defaultCurrency: "USD",
  defaultRisk: "1",
  bio: "",
  cards: [],
};

function detectBrand(digits: string): CardBrand {
  if (/^4/.test(digits)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "Amex";
  return "Card";
}

function luhnValid(digits: string): boolean {
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function formatCardInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

export default function ProfileView() {
  const { user, ready, updateDisplayName } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";
  const [profile, setProfile] = useState<StoredProfile>(EMPTY_PROFILE);
  const [savedMsg, setSavedMsg] = useState(false);

  // Add card form state (never persisted raw; only brand + last4 are stored)
  const [showCardForm, setShowCardForm] = useState(false);
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardError, setCardError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.email) return;
    try {
      const raw = localStorage.getItem(profileStorageKey(user.email));
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredProfile>;
        setProfile({
          ...EMPTY_PROFILE,
          ...parsed,
          displayName: parsed.displayName || user.name,
          cards: Array.isArray(parsed.cards) ? parsed.cards : [],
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
    return <div className="py-12 text-center text-xs text-[var(--text-muted)]">Loading profile...</div>;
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
            ? "Đăng nhập bằng tài khoản Google để chỉnh sửa thông tin cá nhân, cài đặt mặc định và quản lý thẻ Visa/Mastercard."
            : "Sign in with your Google account to edit personal details, trading preferences, and saved payment methods."}
        </p>
        <Link
          href="/login?next=/profile"
          className="mt-5 inline-flex items-center justify-center rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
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

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    setCardError(null);

    const digits = cardNumber.replace(/\D/g, "");
    if (!cardHolder.trim() || cardHolder.trim().length < 2) {
      setCardError("Please enter the cardholder name.");
      return;
    }
    if (digits.length < 13 || digits.length > 19 || !luhnValid(digits)) {
      setCardError("Please enter a valid Visa, Mastercard, or Amex card number.");
      return;
    }
    const expMatch = cardExpiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!expMatch) {
      setCardError("Enter expiry in MM/YY format (e.g., 08/29).");
      return;
    }

    const brand = detectBrand(digits);
    const last4 = digits.slice(-4);
    const newCard: SavedCard = {
      id: `card_${Date.now()}`,
      brand,
      last4,
      holder: cardHolder.trim().toUpperCase(),
      expiry: cardExpiry,
      isDefault: profile.cards.length === 0,
    };

    persist({ ...profile, cards: [...profile.cards, newCard] });
    // Clear sensitive input immediately from memory
    setCardHolder("");
    setCardNumber("");
    setCardExpiry("");
    setShowCardForm(false);
  };

  const setDefaultCard = (id: string) => {
    persist({
      ...profile,
      cards: profile.cards.map((c) => ({ ...c, isDefault: c.id === id })),
    });
  };

  const removeCard = (id: string) => {
    const remaining = profile.cards.filter((c) => c.id !== id);
    if (remaining.length > 0 && !remaining.some((c) => c.isDefault)) {
      remaining[0] = { ...remaining[0], isDefault: true };
    }
    persist({ ...profile, cards: remaining });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* Left 2 Columns: Personal Info + Saved Cards */}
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
                <Label htmlFor="prof-email">Account Email (Google)</Label>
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
                <Label htmlFor="prof-country">Country / Region</Label>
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
                <Label htmlFor="prof-broker">Primary Broker / Prop Firm</Label>
                <input
                  id="prof-broker"
                  type="text"
                  placeholder="e.g., FTMO, IC Markets, Exness"
                  value={profile.broker}
                  onChange={(e) => setProfile((p) => ({ ...p, broker: e.target.value }))}
                  className={field}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="prof-curr">Default Account Currency</Label>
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
                <Label htmlFor="prof-risk">Default Risk % per Trade</Label>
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
              <Label htmlFor="prof-bio">Trading Notes / Bio</Label>
              <textarea
                id="prof-bio"
                rows={3}
                placeholder="e.g., London & NY session XAU/USD & EUR/USD intraday trader"
                value={profile.bio}
                onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                className={field}
              />
            </div>

            <button
              type="submit"
              className="cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              {vi ? "Lưu Thay Đổi Hồ Sơ" : "Save Profile Changes"}
            </button>
          </form>
        </Card>

        {/* Saved Payment Methods (PCI-DSS Safe: Brand + Last 4 Only) */}
        <Card>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {vi ? "Thẻ Thanh Toán Đã Lưu (Visa / Mastercard)" : "Saved Payment Methods (Visa / Mastercard)"}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                {vi ? "Quản lý thẻ thanh toán cho gói Pro & Premium." : "Manage saved billing cards for fast Pro & Premium checkout."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowCardForm((s) => !s);
                setCardError(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
            >
              <Plus size={13} /> {vi ? "Thêm Thẻ" : "Add Card"}
            </button>
          </div>

          {showCardForm && (
            <form
              onSubmit={handleAddCard}
              noValidate
              className="mt-4 space-y-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-primary)]">Add Visa / Mastercard</span>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#089981]">
                  <Lock size={11} /> Only last 4 digits stored (PCI-DSS safe)
                </span>
              </div>

              {cardError && (
                <div className="flex items-start gap-2 rounded-[4px] border border-[#F23645] bg-[var(--bg-panel)] p-2 text-xs text-[#F23645]">
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                  <span>{cardError}</span>
                </div>
              )}

              <div>
                <Label htmlFor="card-holder">Cardholder Name</Label>
                <input
                  id="card-holder"
                  type="text"
                  autoComplete="cc-name"
                  placeholder="LA DUC ANH"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className={field}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <Label htmlFor="card-num">Card Number</Label>
                  <input
                    id="card-num"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                    className={`font-num ${field}`}
                  />
                </div>
                <div>
                  <Label htmlFor="card-exp">Expiry (MM/YY)</Label>
                  <input
                    id="card-exp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="08/29"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiryInput(e.target.value))}
                    className={`font-num ${field}`}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
                >
                  Save Card Reference
                </button>
                <button
                  type="button"
                  onClick={() => setShowCardForm(false)}
                  className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 space-y-2.5">
            {profile.cards.length === 0 ? (
              <div className="rounded-[4px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 text-center text-xs text-[var(--text-muted)]">
                <CreditCard size={20} className="mx-auto mb-1.5 text-[var(--text-muted)]" />
                No saved cards yet. Click <strong>Add Card</strong> to save a masked Visa/Mastercard reference.
              </div>
            ) : (
              profile.cards.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col justify-between gap-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-12 items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] font-bold text-[var(--accent-gold)]">
                      {c.brand.toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-num text-sm font-semibold text-[var(--text-primary)]">
                          {c.brand} •••• {c.last4}
                        </span>
                        {c.isDefault && (
                          <span className="rounded-[3px] border border-[#089981] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#089981]">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="font-num mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {c.holder} · Expires {c.expiry}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!c.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultCard(c.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                      >
                        <Star size={11} /> Set Default
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeCard(c.id)}
                      aria-label={`Remove ${c.brand} ending in ${c.last4}`}
                      className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:border-[#F23645] hover:text-[#F23645]"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-[11px] leading-relaxed text-[var(--text-muted)]">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[#089981]" />
            <span>
              <strong>PCI-DSS Security Notice:</strong> PipVault never stores full card numbers or CVV codes. Only your
              card brand, last 4 digits, cardholder name, and expiry are saved for display. Actual billing and card
              tokenization are handled securely by our payment processor at checkout.
            </span>
          </div>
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
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Current Subscription
            </div>
            <div className="mt-2 flex items-center justify-between rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Crown size={15} className="text-[var(--accent-gold)]" />
                <span className="text-sm font-semibold capitalize text-[var(--text-primary)]">{user.plan} Plan</span>
              </div>
              <span className="font-num text-xs text-[var(--text-muted)]">
                {user.plan === "standard" ? "$0/mo" : user.plan === "pro" ? "$14.99/mo" : "$29/mo"}
              </span>
            </div>
            <Link
              href="/pricing"
              className="mt-3 block w-full rounded-[4px] bg-[var(--accent-gold)] py-2 text-center text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              Upgrade or Manage Plan
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
