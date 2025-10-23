"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye, EyeOff } from "lucide-react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface NewsArticle {
  id: string
  title: string
  content: string
  author: string
  created_at: string
  published: boolean
}

export function NewsManager({ news }: { news: NewsArticle[] }) {
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const handleDelete = async (id: string) => {
    if (!confirm("Möchtest du diese News wirklich löschen?")) return

    await supabase.from("news").delete().eq("id", id)
    router.refresh()
  }

  const handleTogglePublish = async (id: string, currentState: boolean) => {
    await supabase.from("news").update({ published: !currentState }).eq("id", id)
    router.refresh()
  }

  if (news.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>Noch keine News vorhanden. Erstelle deine erste News!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {news.map((article) => (
        <Card key={article.id} className="p-4 glass border-border/50">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-lg">{article.title}</h3>
                <Badge variant={article.published ? "default" : "secondary"}>
                  {article.published ? "Veröffentlicht" : "Entwurf"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{article.content}</p>
              <div className="text-xs text-muted-foreground">
                Von {article.author} • {new Date(article.created_at).toLocaleDateString("de-DE")}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleTogglePublish(article.id, article.published)}
                title={article.published ? "Verstecken" : "Veröffentlichen"}
              >
                {article.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
              <Button size="sm" variant="outline" asChild>
                <a href={`/admin/news/${article.id}`}>
                  <Edit className="w-4 h-4" />
                </a>
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleDelete(article.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
