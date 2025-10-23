import { Card } from "@/components/ui/card"
import { Wrench } from "lucide-react"

export function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-2xl w-full p-12 glass border-border/50 text-center">
        <div className="w-20 h-20 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6 glow">
          <Wrench className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-4">Wartungsarbeiten</h1>
        <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
          Wir führen gerade Wartungsarbeiten durch, um FoundationRP noch besser zu machen.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Wir sind bald wieder für dich da. Vielen Dank für deine Geduld!
        </p>
        <div className="mt-8 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Bei dringenden Fragen erreichst du uns auf Discord:
            <br />
            <a href="#" className="text-primary hover:underline mt-2 inline-block">
              discord.gg/foundationrp
            </a>
          </p>
        </div>
      </Card>
    </div>
  )
}
