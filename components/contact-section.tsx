"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Phone, MessageCircle, MapPin, Clock, Send } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.%0A%0A${formData.message}%0A%0ATelefone: ${formData.phone}%0AEmail: ${formData.email}`
    window.open(`https://wa.me/5584996528092?text=${whatsappMessage}`, "_blank")
  }

  return (
    <section id="contato" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent font-medium">
            Contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Transforme seu projeto
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Entre em contato conosco e solicite um orçamento sem compromisso. 
            Nossa equipe está pronta para atendê-lo.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Endereço</h3>
                  <p className="text-muted-foreground">
                    R. Rio Açu, 16 - Emaús<br />
                    Parnamirim - RN, 59149-230
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Telefones</h3>
                  <p className="text-muted-foreground">
                    <Link href="tel:+558432058038" className="hover:text-foreground transition-colors">
                      (84) 3205-8038 <span className="text-xs">(Fixo)</span>
                    </Link><br />
                    <Link href="tel:+5584996528092" className="hover:text-foreground transition-colors">
                      (84) 99652-8092 <span className="text-xs">(Comercial)</span>
                    </Link><br />
                    <Link href="tel:+5584999124698" className="hover:text-foreground transition-colors">
                      (84) 99912-4698 <span className="text-xs">(Coordenação)</span>
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Horário de Funcionamento</h3>
                  <p className="text-muted-foreground text-sm">
                    Segunda a Quinta: 07:30 - 18:00<br />
                    Sexta: 07:30 - 16:30<br />
                    Sábado e Domingo: Fechado
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="glass p-2 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.088738785!2d-35.26376!3d-5.91361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b2ff8a0e66c3c1%3A0x8b8b8b8b8b8b8b8b!2sR.%20Rio%20A%C3%A7u%2C%2016%20-%20Ema%C3%BAs%2C%20Parnamirim%20-%20RN%2C%2059149-230!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
                title="Localização ArtGlass"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-lg"
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Solicite um orçamento
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nome completo
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="(84) 99999-9999"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                  placeholder="Descreva seu projeto ou dúvida..."
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-foreground text-background px-6 py-4 rounded-lg font-medium hover:bg-foreground/90 transition-all"
              >
                <Send className="w-4 h-4" />
                Enviar mensagem via WhatsApp
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center mb-4">
                Ou entre em contato diretamente:
              </p>
              <Link
                href="https://wa.me/5584996528092?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#20BD5A] transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Conversar no WhatsApp
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
