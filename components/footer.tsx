"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#sobre", label: "Sobre" },
  { href: "#produtos", label: "Produtos" },
  { href: "#projetos", label: "Projetos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#informacoes", label: "Informações Técnicas" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
]

const products = [
  "Esquadrias de Alumínio",
  "Guarda-corpo",
  "Box para Banheiro",
  "Portas ACM",
  "Fachadas de Vidro",
  "Vidros Temperados",
]

export function Footer() {
  return (
    <footer className="bg-card/80 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link href="#home" className="inline-block">
              <span className="text-2xl font-bold tracking-tight text-foreground">
                Art<span className="text-metallic">Glass</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Especialistas em esquadrias de alumínio, vidros e portas ACM. 
              Qualidade premium desde 2007 em Natal e Parnamirim/RN.
            </p>
            <div className="flex gap-3">
              <Link
                href="https://wa.me/5584996528092"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-lg hover:bg-accent/20 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link
                href="#"
                className="p-2 glass rounded-lg hover:bg-accent/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-muted-foreground" />
              </Link>
              <Link
                href="#"
                className="p-2 glass rounded-lg hover:bg-accent/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-muted-foreground" />
              </Link>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Produtos</h3>
            <ul className="space-y-2">
              {products.map((product) => (
                <li key={product}>
                  <Link
                    href="#produtos"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>R. Rio Açu, 16 - Emaús, Parnamirim - RN, 59149-230</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <Link href="tel:+558432058038" className="hover:text-foreground transition-colors">
                  (84) 3205-8038
                </Link>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                <Link href="tel:+5584996528092" className="hover:text-foreground transition-colors">
                  (84) 99652-8092
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} ArtGlass Esquadrias. Todos os direitos reservados.
            </p>
            <p className="text-xs text-muted-foreground">
              CNPJ: XX.XXX.XXX/0001-XX
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
