import { requireAuth } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { NewsForm } from "@/components/admin/news-form"
import { notFound } from "next/navigation"

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuth()
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  const { data: article } = await supabase.from("news").select("*").eq("id", id).single()

  if (!article) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">News bearbeiten</h1>
            <p className="text-muted-foreground">Bearbeite den News-Artikel</p>
          </div>
          <NewsForm article={article} />
        </div>
      </div>
    </div>
  )
}
