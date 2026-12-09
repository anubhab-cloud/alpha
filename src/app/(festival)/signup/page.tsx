import { AuthPage, type AuthQuery } from "@/components/auth/AuthPage";
export const metadata = { title: "Create account" };
export default async function Page({ searchParams }: { searchParams: Promise<AuthQuery> }) {
  return <AuthPage mode="signup" params={await searchParams} />;
}
