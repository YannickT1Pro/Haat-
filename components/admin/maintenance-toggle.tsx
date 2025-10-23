"use client"

import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export function MaintenanceToggle({ initialState }: { initialState: boolean }) {
  const [enabled, setEnabled] = useState(initialState)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const handleToggle = async (checked: boolean) => {
    setLoading(true)
    setEnabled(checked)

    console.log("[v0] Toggling maintenance mode to:", checked)

    const { data, error } = await supabase
      .from("settings")
      .update({ value: checked.toString() })
      .eq("key", "maintenance_mode")
      .select()

    console.log("[v0] Update result:", data)
    console.log("[v0] Update error:", error)

    setLoading(false)
    router.refresh()
  }

  return (
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <Label htmlFor="maintenance-mode" className="text-base">
          Wartungsmodus aktivieren
        </Label>
        <p className="text-sm text-muted-foreground">
          Wenn aktiviert, sehen Besucher eine Wartungsseite anstelle der normalen Website
        </p>
      </div>
      <Switch id="maintenance-mode" checked={enabled} onCheckedChange={handleToggle} disabled={loading} />
    </div>
  )
}
