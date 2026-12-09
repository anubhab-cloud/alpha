import { AuthPage, type AuthQuery } from "@/components/auth/AuthPage";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: Promise<AuthQuery> }) {
  return <AuthPage mode="login" params={await searchParams} />;
}
