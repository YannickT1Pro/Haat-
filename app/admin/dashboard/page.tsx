import { requireAuth } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogOut, Plus, Settings } from "lucide-react"
import { redirect } from "next/navigation"
import { NewsManager } from "@/components/admin/news-manager"
import { MaintenanceToggle } from "@/components/admin/maintenance-toggle"

async function handleLogout() {
  "use server"
  const supabase = await getSupabaseServerClient()
  await supabase.auth.signOut()
  redirect("/admin/login")
}

export default async function AdminDashboardPage() {
  const user = await requireAuth()
  const supabase = await getSupabaseServerClient()

  // Fetch all news articles
  const { data: news } = await supabase.from("news").select("*").order("created_at", { ascending: false })

  // Fetch maintenance mode setting
  const { data: maintenanceSetting } = await supabase
    .from("settings")
    .select("*")
    .eq("key", "maintenance_mode")
    .single()

  const maintenanceMode = maintenanceSetting?.value === "true"

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="border-b border-border/50 bg-card/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <form action={handleLogout}>
              <Button variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Abmelden
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 glass border-border/50">
            <div className="text-sm text-muted-foreground mb-1">Gesamt News</div>
            <div className="text-3xl font-bold">{news?.length || 0}</div>
          </Card>
          <Card className="p-6 glass border-border/50">
            <div className="text-sm text-muted-foreground mb-1">Veröffentlicht</div>
            <div className="text-3xl font-bold">{news?.filter((n) => n.published).length || 0}</div>
          </Card>
          <Card className="p-6 glass border-border/50">
            <div className="text-sm text-muted-foreground mb-1">Entwürfe</div>
            <div className="text-3xl font-bold">{news?.filter((n) => !n.published).length || 0}</div>
          </Card>
        </div>

        {/* Maintenance Mode */}
        <Card className="p-6 glass border-border/50">
          <h2 className="text-xl font-bold mb-4">Wartungsmodus</h2>
          <MaintenanceToggle initialState={maintenanceMode} />
        </Card>

        {/* News Management */}
        <Card className="p-6 glass border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">News Verwaltung</h2>
            <Button asChild>
              <a href="/admin/news/new">
                <Plus className="w-4 h-4 mr-2" />
                Neue News
              </a>
            </Button>
          </div>
          <NewsManager news={news || []} />
        </Card>
      </div>
    </div>
  )
}
