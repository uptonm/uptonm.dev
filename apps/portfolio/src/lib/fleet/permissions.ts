/**
 * Role model for the operations console.
 *
 * Three roles, so that read access, safe mutations, and destructive actions can
 * diverge. `lib/fleet/auth.ts` gives an account its role, and none to an account
 * that no setting names. The dashboard itself is for admins (see lib/admin.ts).
 */
export type FleetRole = "viewer" | "operator" | "admin";

export type FleetPermission =
  | "read"
  | "refresh"
  | "acknowledge"
  | "redeploy"
  | "cancel_deployment"
  | "rollback";

const ROLE_PERMISSIONS: Record<FleetRole, ReadonlySet<FleetPermission>> = {
  viewer: new Set<FleetPermission>(["read"]),
  operator: new Set<FleetPermission>([
    "read",
    "refresh",
    "acknowledge",
    "redeploy",
    "cancel_deployment",
  ]),
  admin: new Set<FleetPermission>([
    "read",
    "refresh",
    "acknowledge",
    "redeploy",
    "cancel_deployment",
    "rollback",
  ]),
};

export function can(role: FleetRole, permission: FleetPermission): boolean {
  return ROLE_PERMISSIONS[role].has(permission);
}

/** Actions requiring a fresh re-authentication (destructive/irreversible). */
export const REAUTH_REQUIRED: ReadonlySet<FleetPermission> = new Set([
  "rollback",
]);
