"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MessageCircle, Mail, MapPin } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log("Form submitted:", formData)
  }

  return (
    <div className="container mx-auto px-4 py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Kontakt</h1>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Hast du Fragen oder Anregungen? Wir freuen uns auf deine Nachricht!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 glass border-border/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Discord</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Tritt unserem Discord-Server bei für schnellen Support
              </p>
              <a href="#" className="text-primary text-sm hover:underline">
                discord.gg/foundationrp
              </a>
            </Card>

            <Card className="p-6 glass border-border/50">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">E-Mail</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">Schreib uns eine E-Mail</p>
              <a href="mailto:info@foundationrp.de" className="text-primary text-sm hover:underline">
                info@foundationrp.de
              </a>
            </Card>

            <Card className="p-6 glass border-border/50">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Server IP</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Verbinde dich direkt mit unserem Server
              </p>
              <code className="text-primary text-sm">play.foundationrp.de</code>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 p-8 glass border-border/50">
            <h2 className="text-2xl font-bold mb-6">Sende uns eine Nachricht</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Dein Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="deine@email.de"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Betreff</Label>
                <Input
                  id="subject"
                  placeholder="Worum geht es?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Nachricht</Label>
                <Textarea
                  id="message"
                  placeholder="Deine Nachricht..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full glow">
                Nachricht senden
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
