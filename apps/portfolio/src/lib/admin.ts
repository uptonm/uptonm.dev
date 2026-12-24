import { resolveRole } from "@/lib/fleet/auth";
import { notFound } from "next/navigation";

/** Lets only an admin into the private dashboard. Anybody else finds no page there. */
export async function requireAdmin() {
  if ((await resolveRole()) !== "admin") notFound();
}
