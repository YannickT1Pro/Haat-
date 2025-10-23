import { Card } from "@/components/ui/card"

export default function ImpressumPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Impressum</h1>
        </div>

        <Card className="p-8 glass border-border/50">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
              <p>
                FoundationRP
                <br />
                Musterstraße 123
                <br />
                12345 Musterstadt
                <br />
                Deutschland
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Kontakt</h2>
              <p>
                E-Mail: info@foundationrp.de
                <br />
                Telefon: +49 (0) 123 456789
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </h2>
              <p>
                Max Mustermann
                <br />
                Musterstraße 123
                <br />
                12345 Musterstadt
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Haftungsausschluss</h2>
              <p className="mb-4">
                <strong className="text-foreground">Haftung für Inhalte:</strong> Die Inhalte unserer Seiten wurden mit
                größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir
                jedoch keine Gewähr übernehmen.
              </p>
              <p>
                <strong className="text-foreground">Haftung für Links:</strong> Unser Angebot enthält Links zu externen
                Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
                Inhalte auch keine Gewähr übernehmen.
              </p>
            </div>
          </div>
        </Card>

        {/* Hidden Admin Link */}
        <div className="text-center">
          <a
            href="/admin/login"
            className="text-xs text-muted-foreground/30 hover:text-muted-foreground/50 transition-colors"
          >
            •
          </a>
        </div>
      </div>
    </div>
  )
}
