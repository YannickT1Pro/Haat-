import { Card } from "@/components/ui/card"
import { Users, Clock, Trophy, TrendingUp } from "lucide-react"

export default function StatsPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Server Statistiken</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Aktuelle Zahlen und Fakten über FoundationRP
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Aktive Spieler</div>
          </Card>

          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Server Online</div>
          </Card>

          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Events pro Monat</div>
          </Card>

          <Card className="p-6 glass border-border/50 text-center">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </Card>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 glass border-border/50">
            <h2 className="text-2xl font-bold mb-6">Community Wachstum</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Registrierte Accounts</span>
                <span className="font-semibold">2,500+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Durchschnittliche Spieler</span>
                <span className="font-semibold">80-120</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Peak Spieler</span>
                <span className="font-semibold">150</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Discord Mitglieder</span>
                <span className="font-semibold">1,200+</span>
              </div>
            </div>
          </Card>

          <Card className="p-8 glass border-border/50">
            <h2 className="text-2xl font-bold mb-6">Server Performance</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Durchschnittliche Tickrate</span>
                <span className="font-semibold text-primary">66 Tick</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Durchschnittlicher Ping</span>
                <span className="font-semibold text-primary">{"<"}30ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Server Restarts</span>
                <span className="font-semibold">Alle 6 Stunden</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Backup Frequenz</span>
                <span className="font-semibold">Stündlich</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="p-8 glass border-primary/20 text-center">
          <h2 className="text-2xl font-bold mb-4">Werde Teil der Statistik</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Schließe dich unserer wachsenden Community an und erlebe das beste deutsche Garry's Mod Roleplay
          </p>
          <a href="/" className="text-primary hover:underline">
            Jetzt beitreten →
          </a>
        </Card>
      </div>
    </div>
  )
}
