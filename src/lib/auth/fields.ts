export type AuthMode = "login" | "signup" | "forgot" | "reset" | "organizer";
export type AuthState = { error?: string; message?: string; email?: string };
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function field(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
}
