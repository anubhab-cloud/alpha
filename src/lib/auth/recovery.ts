export const recoveryCookie = "rf-password-recovery";
export const recoveryOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https:"),
  sameSite: "lax",
  path: "/",
  maxAge: 15 * 60,
} as const;
