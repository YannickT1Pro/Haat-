import { Card } from "@/components/ui/card"
import { Code, Palette, Cpu, Database, Lock, Rocket, Users, Wrench } from "lucide-react"

const features = [
  {
    icon: Code,
    title: "Custom Scripts",
    description: "Einzigartige, selbst entwickelte Scripts für ein unvergleichliches Spielerlebnis",
    color: "primary",
  },
  {
    icon: Palette,
    title: "Individuelles Design",
    description: "Professionell gestaltete Benutzeroberflächen und HUDs",
    color: "accent",
  },
  {
    icon: Cpu,
    title: "Performance",
    description: "Optimierte Server-Performance für flüssiges Gameplay ohne Lags",
    color: "primary",
  },
  {
    icon: Database,
    title: "Persistente Daten",
    description: "Dein Fortschritt wird sicher gespeichert und bleibt erhalten",
    color: "accent",
  },
  {
    icon: Lock,
    title: "Anti-Cheat",
    description: "Modernste Anti-Cheat-Systeme für faires Spielen",
    color: "primary",
  },
  {
    icon: Rocket,
    title: "Regelmäßige Updates",
    description: "Kontinuierliche Verbesserungen und neue Features",
    color: "accent",
  },
  {
    icon: Users,
    title: "Fraktionssystem",
    description: "Vielfältige Fraktionen mit einzigartigen Fähigkeiten und Aufgaben",
    color: "primary",
  },
  {
    icon: Wrench,
    title: "Crafting & Economy",
    description: "Komplexes Wirtschaftssystem mit Crafting und Handel",
    color: "accent",
  },
]

export default function FeaturesPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Unsere Features</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Entdecke die einzigartigen Features, die FoundationRP zu etwas Besonderem machen
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
                <div
                  className={`w-12 h-12 rounded-lg ${
                    feature.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  } flex items-center justify-center mb-4 group-hover:${
                    feature.color === "primary" ? "bg-primary/20" : "bg-accent/20"
                  } transition-colors`}
                >
                  <Icon className={`w-6 h-6 ${feature.color === "primary" ? "text-primary" : "text-accent"}`} />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Detailed Features */}
        <div className="space-y-6 pt-8">
          <Card className="p-8 glass border-border/50">
            <h2 className="text-2xl font-bold mb-4">Erweiterte Gameplay-Features</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Dynamisches Wirtschaftssystem:</strong> Unser Server verfügt über
                ein komplexes Wirtschaftssystem mit Angebot und Nachfrage. Preise ändern sich basierend auf
                Spieleraktivitäten.
              </p>
              <p>
                <strong className="text-foreground">Crafting & Produktion:</strong> Stelle eigene Items her, baue
                Produktionsstätten auf und handle mit anderen Spielern.
              </p>
              <p>
                <strong className="text-foreground">Skill-System:</strong> Entwickle deinen Charakter weiter und schalte
                neue Fähigkeiten frei.
              </p>
              <p>
                <strong className="text-foreground">Events & Missionen:</strong> Regelmäßige Server-Events und
                dynamische Missionen sorgen für Abwechslung.
              </p>
            </div>
          </Card>

          <Card className="p-8 glass border-border/50">
            <h2 className="text-2xl font-bold mb-4">Technische Features</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Optimierte Performance:</strong> Durch kontinuierliche Optimierung
                garantieren wir flüssiges Gameplay auch bei vielen Spielern.
              </p>
              <p>
                <strong className="text-foreground">Moderne Infrastruktur:</strong> Hochleistungsserver mit DDoS-Schutz
                und 99.9% Uptime.
              </p>
              <p>
                <strong className="text-foreground">Backup-System:</strong> Regelmäßige Backups schützen deine Daten vor
                Verlust.
              </p>
              <p>
                <strong className="text-foreground">Custom Content:</strong> Alle Addons und Scripts sind selbst
                entwickelt und optimiert.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
