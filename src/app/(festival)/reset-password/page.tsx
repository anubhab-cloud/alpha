import { cookies } from "next/headers";
import { AuthPage } from "@/components/auth/AuthPage";
import { recoveryCookie } from "@/lib/auth/recovery";
import { authClient } from "@/lib/supabase/server";
export const metadata = { title: "Reset password" };

export default async function Page() {
  const marker = (await cookies()).get(recoveryCookie)?.value;
  const client = marker ? await authClient() : null;
  const user = client ? (await client.auth.getUser()).data.user : null;
  return <AuthPage mode="reset" recoveryReady={!!user && user.id === marker} />;
}
