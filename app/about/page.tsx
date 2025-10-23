import { Card } from "@/components/ui/card"
import { Target, Heart, Lightbulb } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Über FoundationRP</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Unsere Mission ist es, das beste deutsche Garry's Mod Roleplay-Erlebnis zu schaffen
          </p>
        </div>

        {/* Story */}
        <Card className="p-8 glass border-border/50">
          <h2 className="text-2xl font-bold mb-4">Unsere Geschichte</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              FoundationRP wurde 2023 mit der Vision gegründet, eine einzigartige Roleplay-Community zu schaffen, die
              sich durch Qualität, Professionalität und Innovation auszeichnet.
            </p>
            <p>
              Was als kleines Projekt begann, hat sich zu einer der beliebtesten deutschen Garry's Mod Roleplay-Server
              entwickelt. Mit über 500 aktiven Spielern und einem engagierten Team arbeiten wir täglich daran, euch das
              beste Spielerlebnis zu bieten.
            </p>
            <p>
              Unser Fokus liegt auf authentischem Roleplay, fairer Moderation und kontinuierlicher Weiterentwicklung.
              Wir hören auf unsere Community und setzen regelmäßig neue Features und Verbesserungen um.
            </p>
          </div>
        </Card>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Qualität</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Wir setzen auf hochwertige Custom-Scripts und professionelle Server-Infrastruktur
            </p>
          </Card>

          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Community</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Eine freundliche und respektvolle Community steht bei uns an erster Stelle
            </p>
          </Card>

          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Innovation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ständige Weiterentwicklung und neue Features für das beste Spielerlebnis
            </p>
          </Card>
        </div>

        {/* Team Teaser */}
        <Card className="p-8 glass border-primary/20 text-center">
          <h2 className="text-2xl font-bold mb-4">Unser Team</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Ein engagiertes Team aus erfahrenen Entwicklern, Moderatoren und Supportern steht dir zur Seite
          </p>
          <a href="/team" className="text-primary hover:underline">
            Lerne unser Team kennen →
          </a>
        </Card>
      </div>
    </div>
  )
}
