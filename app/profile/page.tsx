import type { Metadata } from "next";
import ProfileView from "@/components/ProfileView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Account Profile & Saved Payment Methods",
  description:
    "Manage your PipVault trader profile, default risk preferences, subscription tier, and saved Visa/Mastercard payment methods.",
  alternates: { canonical: "/profile" },
};

export default function ProfilePage() {
  return (
    <>
      <PageHeader
        title="Account Profile & Billing"
        titleVi="Hồ Sơ Cá Nhân & Phương Thức Thanh Toán"
        subtitle="Update your trader profile, default risk settings, and manage saved payment cards."
        subtitleVi="Cập nhật thông tin trader, cài đặt rủi ro mặc định và quản lý thẻ Visa/Mastercard đã lưu."
      />
      <ProfileView />
    </>
  );
}
