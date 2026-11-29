import type { Metadata } from "next";
import { Clock, Mail, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Card, PageHeader } from "@/components/ui";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact PipVault – Support & Feedback",
  description:
    "Contact the PipVault team with questions, calculation error reports, feature requests or privacy enquiries. Email pipvault.online@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Contact Us"
        titleVi="Liên Hệ Hỗ Trợ"
        subtitle="Questions, feedback, or spotted an error in a calculation? We read every message."
        subtitleVi="Có câu hỏi, góp ý hoặc cần hỗ trợ kích hoạt gói? Chúng tôi đọc và phản hồi mọi tin nhắn."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <ContactForm />
        </Card>
        <div className="space-y-3">
          <Card>
            <Mail className="text-[var(--accent-gold)]" size={18} />
            <h2 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">Email support</h2>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-num mt-1 block text-xs text-[var(--accent-gold)] hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </Card>
          <Card>
            <Clock className="text-[var(--accent-gold)]" size={18} />
            <h2 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">Response time</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">We aim to reply within 2 business days.</p>
          </Card>
          <Card>
            <MessageSquare className="text-[var(--accent-gold)]" size={18} />
            <h2 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">Please note</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              We cannot provide personal financial or trading advice, or recommendations on specific trades, brokers or
              prop firms.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
