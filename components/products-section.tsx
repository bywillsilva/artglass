"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const products = [
  {
    title: "Esquadrias de Alumínio",
    description: "Portas e janelas em alumínio com design moderno, alta durabilidade e acabamento premium.",
    features: ["Alta resistência", "Baixa manutenção", "Isolamento térmico"],
  },
  {
    title: "Guarda-corpo",
    description: "Guarda-corpos em vidro e alumínio para escadas, sacadas e mezaninos com segurança e elegância.",
    features: ["Vidro temperado", "Fixação segura", "Design clean"],
  },
  {
    title: "Box para Banheiro",
    description: "Box em vidro temperado com perfis de alumínio, sistemas de abertura práticos e seguros.",
    features: ["Vidro 8mm", "Roldanas silenciosas", "Perfis premium"],
  },
  {
    title: "Portas ACM",
    description: "Portas em ACM (Aluminium Composite Material) com acabamento sofisticado e alta durabilidade.",
    features: ["Resistente", "Isolamento acústico", "Personalização total"],
  },
  {
    title: "Fachadas de Vidro",
    description: "Fachadas em pele de vidro para edifícios comerciais e residenciais com visual contemporâneo.",
    features: ["Visual moderno", "Iluminação natural", "Eficiência energética"],
  },
  {
    title: "Vidros Temperados",
    description: "Vidros temperados para diversas aplicações: tampos de mesa, prateleiras, divisórias e mais.",
    features: ["5x mais resistente", "Segurança", "Diversas espessuras"],
  },
  {
    title: "Cortina de Vidro",
    description: "Sistema de fechamento em vidro para varandas que permite aproveitamento total do espaço.",
    features: ["Abertura total", "Vedação eficiente", "Estética elegante"],
  },
  {
    title: "Estruturas Personalizadas",
    description: "Projetos sob medida em alumínio e vidro para necessidades específicas do seu projeto.",
    features: ["Sob medida", "Projeto técnico", "Execução especializada"],
  },
]

export function ProductsSection() {
  return (
    <section id="produtos" className="py-24 lg:py-32">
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
            Produtos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Soluções em Alumínio e Vidro
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Oferecemos uma linha completa de produtos com qualidade premium 
            e acabamento impecável para seu projeto.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass p-6 rounded-lg hover:bg-card/80 transition-all duration-500"
            >
              <div className="aspect-[4/3] bg-secondary/30 rounded-lg mb-5 overflow-hidden flex items-center justify-center">
                <div className="text-5xl font-bold text-muted-foreground/20 group-hover:scale-110 transition-transform duration-500">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                {product.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {product.description}
              </p>
              
              <div className="space-y-1.5 mb-4">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 bg-accent rounded-full" />
                    {feature}
                  </div>
                ))}
              </div>

              <Link
                href="https://wa.me/5584996528092?text=Olá! Gostaria de saber mais sobre os produtos da ArtGlass."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent transition-colors"
              >
                Saiba mais
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <Link
            href="https://wa.me/5584996528092?text=Olá! Gostaria de solicitar um orçamento."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-sm text-base font-medium hover:bg-foreground/90 transition-all"
          >
            Solicitar Orçamento Personalizado
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
