import { redirect } from "next/navigation";
import { authClient } from "@/lib/supabase/server";

export async function organizerAccess() {
  const client = await authClient();
  if (!client) return { status: "unavailable" } as const;
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data, error } = await client.rpc("is_organizer");
  if (error) return { status: "unavailable" } as const;
  if (data !== true) return { status: "denied" } as const;
  return { status: "granted", client } as const;
}
