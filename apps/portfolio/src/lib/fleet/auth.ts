import "server-only";

import { isFromAnotherSite } from "@/lib/auth-site";
import { auth } from "@clerk/nextjs/server";
import {
  can,
  type FleetPermission,
  type FleetRole,
  REAUTH_REQUIRED,
} from "./permissions";

function envUserIds(name: string): Set<string> {
  const raw = process.env[name]?.trim();
  if (!raw) {
    return new Set();
  }
  return new Set(
    raw
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

/**
 * The role of whoever is signed in. An account has one only when a setting
 * names it, so without those settings nobody gets in. A session that was made
 * for another site doesn't count.
 */
export async function resolveRole(): Promise<FleetRole | undefined> {
  const { sessionClaims, userId } = await auth.protect();
  if (isFromAnotherSite(sessionClaims)) return undefined;
  if (envUserIds("FLEET_ADMIN_USER_IDS").has(userId)) return "admin";
  if (envUserIds("FLEET_OPERATOR_USER_IDS").has(userId)) return "operator";
  return undefined;
}

export async function requirePermission(
  permission: FleetPermission,
): Promise<{ role: FleetRole; userId: string }> {
  const { userId } = await auth.protect();
  const role = await resolveRole();
  if (!role || !can(role, permission)) {
    throw new Error("forbidden");
  }
  return { role, userId };
}

export function requiresReauth(permission: FleetPermission): boolean {
  return REAUTH_REQUIRED.has(permission);
}
