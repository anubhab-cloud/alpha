"use client";

import { useRouter } from "next/navigation";
import { WindNotFound } from "./WindNotFound";

export function WindNotFoundRoute() {
  const router = useRouter();

  return (
    <WindNotFound
      label="RoboFiesta"
      onHome={() => router.push("/")}
      onBack={() => router.back()}
    />
  );
}
