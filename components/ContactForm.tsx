"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { Label, Select } from "@/components/ui";
import { SUPPORT_EMAIL } from "@/lib/site";

const field =
  "w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-colors focus:border-[var(--accent-gold)]";

export default function ContactForm() {
  const { lang } = useLang();
  const vi = lang === "vi";
  const [form, setForm] = useState({ name: "", email: "", topic: "General question", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const subject = encodeURIComponent(`[PipVault] ${form.topic}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-md border border-[#089981] bg-[#0B0E11] p-6 text-center">
        <CheckCircle2 className="text-[#089981]" size={32} />
        <h2 className="mt-3 text-base font-semibold text-[#F0F3FA]">Your email app should now be open</h2>
        <p className="mt-1.5 max-w-sm text-xs text-[#787B86]">
          Press send in your email client to deliver the message. If nothing opened, email us directly at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--accent-gold)] hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-4 cursor-pointer text-xs font-medium text-[var(--accent-gold)] hover:underline"
        >
          Back to form
        </button>
      </div>
    );
  }

  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-[#F23645]">{errors[k]}</p>;

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">{vi ? "Họ và Tên" : "Name"}</Label>
          <input id="name" className={field} value={form.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" />
          {err("name")}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" type="email" className={field} value={form.email} onChange={(e) => set("email")(e.target.value)} autoComplete="email" />
          {err("email")}
        </div>
      </div>
      <div>
        <Label htmlFor="topic">{vi ? "Chủ Đề" : "Topic"}</Label>
        <Select id="topic" value={form.topic} onChange={set("topic")}>
          <option>{vi ? "Câu hỏi chung" : "General question"}</option>
          <option>{vi ? "Báo lỗi tính toán" : "Report a calculation error"}</option>
          <option>{vi ? "Đề xuất tính năng" : "Feature request"}</option>
          <option>{vi ? "Yêu cầu quyền riêng tư" : "Privacy request"}</option>
          <option>{vi ? "Quảng cáo & Hợp tác" : "Advertising & partnerships"}</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="message">{vi ? "Nội Dung Tin Nhắn" : "Message"}</Label>
        <textarea id="message" rows={5} className={field} value={form.message} onChange={(e) => set("message")(e.target.value)} />
        {err("message")}
      </div>
      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-sm font-medium text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
      >
        <Send size={14} /> {vi ? "Gửi Tin Nhắn" : "Send message"}
      </button>
      <p className="text-xs text-[var(--text-muted)]">
        {vi
          ? "Khi bấm gửi, ứng dụng email mặc định của bạn sẽ mở với nội dung điền sẵn. Chúng tôi không lưu nội dung form trên máy chủ."
          : "Submitting opens your default email app with your message pre-filled. We do not store form contents on our servers."}
      </p>
    </form>
  );
}
