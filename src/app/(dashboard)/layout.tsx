import { DashboardLayout } from "@/components/layouts/DashboardLayout/DashboardLayout";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
