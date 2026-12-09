import { AuthPage, type AuthQuery } from "@/components/auth/AuthPage";
export const metadata = { title: "Forgot password" };
export default async function Page({ searchParams }: { searchParams: Promise<AuthQuery> }) {
  return <AuthPage mode="forgot" params={await searchParams} />;
}
