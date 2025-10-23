import { getSupabaseServerClient } from "./supabase/server"
import { redirect } from "next/navigation"

export async function requireAuth() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  return user
}
