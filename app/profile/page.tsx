import type { Metadata } from "next";
import ProfileView from "@/components/ProfileView";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Account Profile & Subscription",
  description:
    "Manage your PipVault trader profile, default risk preferences, and subscription tier.",
  alternates: { canonical: "/profile" },
};

export default function ProfilePage() {
  return (
    <>
      <PageHeader
        title="Account Profile & Subscription"
        titleVi="Hồ Sơ Cá Nhân & Gói Thành Viên"
        subtitle="Update your trader profile, default risk settings, and manage your PipVault plan."
        subtitleVi="Cập nhật thông tin trader, cài đặt rủi ro mặc định và quản lý gói thành viên PipVault."
      />
      <ProfileView />
    </>
  );
}
