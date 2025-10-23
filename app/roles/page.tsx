import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Briefcase, Wrench, Heart, Flame, Users } from "lucide-react"

const roles = [
  {
    icon: Shield,
    name: "Polizei",
    description: "Sorge für Recht und Ordnung in der Stadt. Verhindere Verbrechen und schütze die Bürger.",
    difficulty: "Mittel",
    players: "15-20",
    color: "primary",
  },
  {
    icon: Flame,
    name: "Feuerwehr",
    description: "Rette Leben und lösche Brände. Sei der Held in der Not.",
    difficulty: "Mittel",
    players: "8-12",
    color: "accent",
  },
  {
    icon: Heart,
    name: "Medic",
    description: "Heile verletzte Spieler und rette Leben. Unverzichtbar für die Community.",
    difficulty: "Einfach",
    players: "10-15",
    color: "primary",
  },
  {
    icon: Briefcase,
    name: "Geschäftsmann",
    description: "Baue dein Wirtschaftsimperium auf. Handle, produziere und werde reich.",
    difficulty: "Schwer",
    players: "20-30",
    color: "accent",
  },
  {
    icon: Wrench,
    name: "Mechaniker",
    description: "Repariere Fahrzeuge und stelle Waffen her. Deine Dienste sind gefragt.",
    difficulty: "Mittel",
    players: "5-10",
    color: "primary",
  },
  {
    icon: Users,
    name: "Bürger",
    description: "Lebe dein Leben in der Stadt. Arbeite, handle und interagiere mit anderen.",
    difficulty: "Einfach",
    players: "Unbegrenzt",
    color: "accent",
  },
]

export default function RolesPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Rollen & Fraktionen</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Wähle deine Rolle und gestalte deine eigene Geschichte in FoundationRP
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role, index) => {
            const Icon = role.icon
            return (
              <Card key={index} className="p-6 glass border-border/50 hover:border-primary/50 transition-all group">
                <div
                  className={`w-12 h-12 rounded-lg ${
                    role.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                  } flex items-center justify-center mb-4 group-hover:${
                    role.color === "primary" ? "bg-primary/20" : "bg-accent/20"
                  } transition-colors`}
                >
                  <Icon className={`w-6 h-6 ${role.color === "primary" ? "text-primary" : "text-accent"}`} />
                </div>
                <h3 className="font-semibold text-xl mb-2">{role.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{role.description}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {role.difficulty}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {role.players} Spieler
                  </Badge>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Additional Info */}
        <Card className="p-8 glass border-border/50">
          <h2 className="text-2xl font-bold mb-4">Weitere Informationen</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Rollenwechsel:</strong> Du kannst jederzeit deine Rolle wechseln, um
              verschiedene Aspekte des Spiels zu erleben.
            </p>
            <p>
              <strong className="text-foreground">Aufstiegssystem:</strong> In jeder Rolle kannst du aufsteigen und neue
              Fähigkeiten freischalten.
            </p>
            <p>
              <strong className="text-foreground">Fraktionen:</strong> Schließe dich mit anderen Spielern zusammen und
              gründe eigene Fraktionen.
            </p>
            <p>
              <strong className="text-foreground">Custom Jobs:</strong> Wir fügen regelmäßig neue Rollen hinzu. Hast du
              Vorschläge? Lass es uns wissen!
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
