"use server";

import { requireAdmin } from "@/lib/admin";
import { FLEET_METRICS_CACHE_TAG } from "@/lib/fleet-metrics";
import { revalidatePath, updateTag } from "next/cache";

export async function refreshFleetMetricsAction(): Promise<void> {
  await requireAdmin();
  updateTag(FLEET_METRICS_CACHE_TAG);
  revalidatePath("/admin");
}
