import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Zap, Shield, Trophy } from "lucide-react"

export default async function HomePage() {
  const supabase = await getSupabaseServerClient()

  // Fetch latest news
  const { data: news } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(3)

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              Willkommen bei <span className="text-primary">FoundationRP</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Erlebe das beste deutsche Garry's Mod Roleplay mit einzigartigen Features, einer aktiven Community und
              professionellem Support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="glow">
                Jetzt beitreten
              </Button>
              <Button size="lg" variant="outline">
                Mehr erfahren
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Warum FoundationRP?</h2>
          <p className="text-muted-foreground text-lg">Die besten Features für dein Roleplay-Erlebnis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Aktive Community</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Über 500 aktive Spieler und ein freundliches Team
            </p>
          </Card>

          <Card className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Custom Content</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Einzigartige Scripts und exklusive Inhalte</p>
          </Card>

          <Card className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professionelles Team steht dir jederzeit zur Seite
            </p>
          </Card>

          <Card className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Events & Belohnungen</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Regelmäßige Events mit tollen Preisen</p>
          </Card>
        </div>
      </section>

      {/* News Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Neuigkeiten</h2>
          <p className="text-muted-foreground text-lg">Bleib auf dem Laufenden</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {news && news.length > 0 ? (
            news.map((article) => (
              <Card key={article.id} className="p-6 glass border-border/50 hover:border-primary/50 transition-all">
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    {new Date(article.created_at).toLocaleDateString("de-DE")}
                  </div>
                  <h3 className="font-semibold text-xl text-balance">{article.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.content}</p>
                  <div className="text-sm text-primary">Von {article.author}</div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-6 glass border-border/50 col-span-full">
              <p className="text-center text-muted-foreground">Keine Neuigkeiten verfügbar</p>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 glass border-primary/20 glow text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Bereit für dein Abenteuer?</h2>
          <p className="text-muted-foreground text-lg mb-8 text-pretty">
            Tritt noch heute unserer Community bei und erlebe unvergessliche Roleplay-Momente
          </p>
          <Button size="lg" className="glow">
            Jetzt starten
          </Button>
        </Card>
      </section>
    </div>
  )
}
