import { Card } from "@/components/ui/card"

export default function DatenschutzPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Datenschutzerklärung</h1>
        </div>

        <Card className="p-8 glass border-border/50">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">1. Datenschutz auf einen Blick</h2>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
                passiert, wenn Sie unsere Website besuchen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">2. Allgemeine Hinweise</h2>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre
                personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie
                dieser Datenschutzerklärung.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">3. Datenerfassung auf unserer Website</h2>
              <p className="mb-4">
                <strong className="text-foreground">Cookies:</strong> Unsere Website verwendet Cookies. Das sind kleine
                Textdateien, die Ihr Webbrowser auf Ihrem Endgerät speichert.
              </p>
              <p>
                <strong className="text-foreground">Server-Log-Dateien:</strong> Der Provider der Seiten erhebt und
                speichert automatisch Informationen in so genannten Server-Log-Dateien.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">4. Ihre Rechte</h2>
              <p>
                Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen
                Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung
                oder Löschung dieser Daten.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">5. Kontakt</h2>
              <p>
                Bei Fragen zum Datenschutz können Sie sich jederzeit an uns wenden:
                <br />
                E-Mail: datenschutz@foundationrp.de
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
