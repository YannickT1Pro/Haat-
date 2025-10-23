import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Wie kann ich dem Server beitreten?",
    answer:
      "Um unserem Server beizutreten, benötigst du Garry's Mod auf Steam. Öffne dann in GMod den Multiplayer-Browser und suche nach 'FoundationRP'. Alternativ kannst du auch direkt über unsere Discord-Community die Server-IP erhalten.",
  },
  {
    question: "Muss ich Addons herunterladen?",
    answer:
      "Ja, beim ersten Beitritt werden automatisch alle benötigten Addons heruntergeladen. Dies kann je nach Internetverbindung 5-15 Minuten dauern. Stelle sicher, dass du genügend Speicherplatz hast.",
  },
  {
    question: "Gibt es Regeln, die ich beachten muss?",
    answer:
      "Ja, wir haben ein umfassendes Regelwerk, das du auf unserem Discord-Server findest. Die wichtigsten Regeln: Respektvoller Umgang, kein RDM (Random Deathmatch), kein Metagaming und authentisches Roleplay.",
  },
  {
    question: "Wie kann ich Admin werden?",
    answer:
      "Wir suchen regelmäßig nach neuen Teammitgliedern. Bewerbungen können über unser Discord-Server eingereicht werden. Voraussetzungen sind: Mindestalter 16 Jahre, aktive Spielzeit von mindestens 50 Stunden und gute Regelkenntnisse.",
  },
  {
    question: "Gibt es VIP oder Donator-Vorteile?",
    answer:
      "Ja, wir bieten verschiedene VIP-Pakete an, die zusätzliche Features und Vorteile bieten. Diese sind jedoch rein kosmetisch oder bieten Quality-of-Life-Verbesserungen. Pay-to-Win gibt es bei uns nicht!",
  },
  {
    question: "Wie oft finden Events statt?",
    answer:
      "Wir veranstalten regelmäßig Events - mindestens 2-3 große Events pro Monat sowie wöchentliche kleinere Events. Ankündigungen erfolgen über Discord und im Spiel.",
  },
  {
    question: "Was mache ich bei technischen Problemen?",
    answer:
      "Bei technischen Problemen kannst du dich an unser Support-Team wenden. Erstelle ein Ticket in unserem Discord-Server oder kontaktiere einen Admin im Spiel. Wir helfen dir gerne weiter!",
  },
  {
    question: "Kann ich eigene Vorschläge einbringen?",
    answer:
      "Absolut! Wir freuen uns über Feedback und Vorschläge aus der Community. Nutze dafür den Vorschläge-Channel in unserem Discord. Die besten Ideen werden umgesetzt!",
  },
]

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Häufig gestellte Fragen</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Hier findest du Antworten auf die wichtigsten Fragen zu FoundationRP
          </p>
        </div>

        {/* FAQ Accordion */}
        <Card className="p-8 glass border-border/50">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        {/* Contact CTA */}
        <Card className="p-8 glass border-primary/20 text-center">
          <h2 className="text-2xl font-bold mb-4">Weitere Fragen?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Wenn deine Frage hier nicht beantwortet wurde, kontaktiere uns gerne direkt
          </p>
          <a href="/contact" className="text-primary hover:underline">
            Zum Kontaktformular →
          </a>
        </Card>
      </div>
    </div>
  )
}
