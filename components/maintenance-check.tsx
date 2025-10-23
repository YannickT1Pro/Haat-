import type React from "react"
import { headers } from "next/headers"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { MaintenancePage } from "./maintenance-page"

export async function MaintenanceCheck({ children }: { children: React.ReactNode }) {
  const supabase = await getSupabaseServerClient()
  const headersList = await headers()
  const pathname = headersList.get("x-pathname") || ""

  if (pathname.startsWith("/admin") || pathname.startsWith("/setup")) {
    return <>{children}</>
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    return <>{children}</>
  }

  // Check if maintenance mode is enabled
  const { data: setting, error } = await supabase
    .from("settings")
    .select("value")
    .eq("key", "maintenance_mode")
    .single()

  const maintenanceMode = setting?.value === "true"

  // Show maintenance page if enabled and user is not authenticated
  if (maintenanceMode) {
    return <MaintenancePage />
  }

  return <>{children}</>
}
