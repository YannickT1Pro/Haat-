import { requireAuth } from "@/lib/auth"
import { NewsForm } from "@/components/admin/news-form"

export default async function NewNewsPage() {
  await requireAuth()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Neue News erstellen</h1>
            <p className="text-muted-foreground">Erstelle einen neuen News-Artikel für die Homepage</p>
          </div>
          <NewsForm />
        </div>
      </div>
    </div>
  )
}
