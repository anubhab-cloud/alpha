import { AppShell } from "@/components/layout/AppShell";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
