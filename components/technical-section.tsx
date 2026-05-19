"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

const technicalInfo = [
  {
    title: "Tipos de Esquadrias",
    items: [
      "Janelas de correr (2 e 4 folhas)",
      "Janelas maxim-ar",
      "Janelas pivotantes",
      "Portas de abrir",
      "Portas de correr",
      "Portas pivotantes",
    ],
  },
  {
    title: "Linhas de Alumínio",
    items: [
      "Linha 25 - Econômica",
      "Linha Suprema - Alto padrão",
      "Linha Gold - Premium",
      "Perfis especiais sob medida",
    ],
  },
  {
    title: "Tipos de Vidro",
    items: [
      "Vidro comum (3mm a 10mm)",
      "Vidro temperado (8mm a 12mm)",
      "Vidro laminado",
      "Vidro refletivo",
      "Vidro insulado (duplo)",
    ],
  },
  {
    title: "Acabamentos",
    items: [
      "Anodizado natural",
      "Anodizado bronze",
      "Pintura eletrostática",
      "Amadeirado",
      "Preto fosco",
      "Branco",
    ],
  },
]

const specifications = [
  {
    label: "Isolamento Acústico",
    description: "Redução de até 35dB com vidros especiais e vedação premium.",
  },
  {
    label: "Vedação",
    description: "Sistema de vedação com borrachas de EPDM de alta durabilidade.",
  },
  {
    label: "Durabilidade",
    description: "Vida útil superior a 25 anos com manutenção adequada.",
  },
  {
    label: "Resistência",
    description: "Perfis de alumínio com tratamento anticorrosão.",
  },
  {
    label: "Segurança",
    description: "Vidros temperados até 5x mais resistentes que vidros comuns.",
  },
  {
    label: "Manutenção",
    description: "Limpeza simples com água e detergente neutro.",
  },
]

export function TechnicalSection() {
  return (
    <section id="informacoes" className="py-24 lg:py-32">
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
            Informações Técnicas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Conheça nossos produtos em detalhes
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Informações técnicas sobre os materiais, linhas e especificações 
            dos produtos ArtGlass.
          </p>
        </motion.div>

        {/* Technical Info Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technicalInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-lg"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4 pb-3 border-b border-border">
                {info.title}
              </h3>
              <ul className="space-y-2">
                {info.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Especificações e Benefícios
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specifications.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-4 rounded-lg bg-secondary/30"
              >
                <h4 className="font-semibold text-foreground mb-2">
                  {spec.label}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {spec.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
