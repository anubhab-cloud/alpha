import { AuthPage } from "@/components/auth/AuthPage";
export const metadata = { title: "Organizer sign-in", robots: { index: false, follow: false } };
export default function Page() { return <AuthPage mode="organizer" />; }
