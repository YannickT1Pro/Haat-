import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Crown, Shield, Wrench, Users } from "lucide-react"

const teamMembers = [
  {
    name: "Max Mustermann",
    role: "Gründer & Projektleiter",
    icon: Crown,
    color: "primary",
    description: "Verantwortlich für die strategische Ausrichtung und Entwicklung des Servers",
  },
  {
    name: "Anna Schmidt",
    role: "Head Admin",
    icon: Shield,
    color: "accent",
    description: "Leitet das Admin-Team und sorgt für faire Moderation",
  },
  {
    name: "Tom Weber",
    role: "Lead Developer",
    icon: Wrench,
    color: "primary",
    description: "Entwickelt Custom Scripts und optimiert die Server-Performance",
  },
  {
    name: "Lisa Müller",
    role: "Community Manager",
    icon: Users,
    color: "accent",
    description: "Kümmert sich um die Community und organisiert Events",
  },
]

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Unser Team</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Lerne die Menschen kennen, die FoundationRP möglich machen
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMembers.map((member, index) => {
            const Icon = member.icon
            return (
              <Card key={index} className="p-8 glass border-border/50 hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 rounded-lg ${
                      member.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                    } flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className={`w-8 h-8 ${member.color === "primary" ? "text-primary" : "text-accent"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                    <Badge variant="secondary" className="mb-3">
                      {member.role}
                    </Badge>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Additional Team Info */}
        <Card className="p-8 glass border-border/50">
          <h2 className="text-2xl font-bold mb-4">Unser gesamtes Team</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Neben unserem Kernteam besteht FoundationRP aus einem engagierten Team von über 20 Moderatoren und
              Supportern, die täglich dafür sorgen, dass alles reibungslos läuft.
            </p>
            <p>
              <strong className="text-foreground">Moderatoren:</strong> Unser Moderatoren-Team ist 24/7 im Einsatz, um
              bei Fragen zu helfen und für ein faires Spielerlebnis zu sorgen.
            </p>
            <p>
              <strong className="text-foreground">Supporter:</strong> Unsere Supporter helfen neuen Spielern beim
              Einstieg und beantworten Fragen zur Spielmechanik.
            </p>
            <p>
              <strong className="text-foreground">Builder:</strong> Unser Builder-Team erschafft einzigartige Maps und
              Locations für besondere Events.
            </p>
          </div>
        </Card>

        {/* Join Team CTA */}
        <Card className="p-8 glass border-primary/20 text-center">
          <h2 className="text-2xl font-bold mb-4">Werde Teil des Teams</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Wir suchen regelmäßig nach motivierten Teammitgliedern. Bewirb dich jetzt auf unserem Discord-Server!
          </p>
          <a href="/contact" className="text-primary hover:underline">
            Mehr erfahren →
          </a>
        </Card>
      </div>
    </div>
  )
}
