"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface NewsArticle {
  id?: string
  title: string
  content: string
  author: string
  published: boolean
}

export function NewsForm({ article }: { article?: NewsArticle }) {
  const [formData, setFormData] = useState({
    title: article?.title || "",
    content: article?.content || "",
    author: article?.author || "",
    published: article?.published || false,
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (article?.id) {
      // Update existing article
      await supabase.from("news").update(formData).eq("id", article.id)
    } else {
      // Create new article
      await supabase.from("news").insert([formData])
    }

    setLoading(false)
    router.push("/admin/dashboard")
    router.refresh()
  }

  return (
    <Card className="p-8 glass border-border/50">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Titel</Label>
          <Input
            id="title"
            placeholder="News Titel"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="author">Autor</Label>
          <Input
            id="author"
            placeholder="Dein Name"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Inhalt</Label>
          <Textarea
            id="content"
            placeholder="News Inhalt..."
            rows={10}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
          <div className="space-y-1">
            <Label htmlFor="published" className="text-base">
              Veröffentlichen
            </Label>
            <p className="text-sm text-muted-foreground">News sofort auf der Homepage anzeigen</p>
          </div>
          <Switch
            id="published"
            checked={formData.published}
            onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
            disabled={loading}
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit" className="flex-1" disabled={loading}>
            {loading ? "Speichern..." : article ? "Aktualisieren" : "Erstellen"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
            Abbrechen
          </Button>
        </div>
      </form>
    </Card>
  )
}
