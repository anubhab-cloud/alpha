"use client";

import { useRouter } from "next/navigation";
import { WindNotFound } from "@/features/error-wind";

export default function AppError({ reset }: { reset: () => void }) {
  const router = useRouter();

  return (
    <WindNotFound
      label="RoboFiesta"
      headline="Couldn't load this page"
      onHome={() => router.push("/")}
      onBack={() => reset()}
    />
  );
}
