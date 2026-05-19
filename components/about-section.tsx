"use client"

import { motion } from "framer-motion"
import { Target, Eye, Heart, CheckCircle } from "lucide-react"

const values = [
  "Verdade",
  "Transparência",
  "Integridade",
  "Respeito",
  "Responsabilidade",
  "Qualidade",
  "Inovação",
  "Atendimento Personalizado",
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 lg:py-32 bg-card/50">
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
            Sobre Nós
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Conheça a ArtGlass
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              A ArtGlass foi fundada em 2007 com o desejo de empreender no segmento 
              de vidros, esquadrias e portas ACM. Desde o início, nossa motivação sempre 
              foi a busca por vencer e superar desafios.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Em 2018, implementamos uma nova fase de crescimento e profissionalização. 
              Investimos em maquinário moderno, ampliamos nossa frota de veículos e 
              expandimos nossa estrutura para 450 metros quadrados.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hoje, seguimos em constante evolução, conscientes de que essa trajetória 
              está apenas começando. Mantemos um compromisso inabalável com a qualidade, 
              a ética e o respeito aos sonhos de cada cliente.
            </p>
            <p className="text-xl font-medium text-foreground italic border-l-2 border-accent pl-6">
              {"Na ArtGlass, não vendemos apenas esquadrias — fazemos parte da realização dos projetos e conquistas de cada pessoa que confia em nosso trabalho."}
            </p>
          </motion.div>

          {/* Mission, Vision, Values */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass p-6 rounded-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Target className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Missão</h3>
              </div>
              <p className="text-muted-foreground">
                Garantir a satisfação do cliente com produtos e serviços de qualidade 
                e eficiência, superando expectativas a cada entrega.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass p-6 rounded-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Eye className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Visão</h3>
              </div>
              <p className="text-muted-foreground">
                Ser referência em expansão e excelência, alcançando destaque no mercado 
                de esquadrias do estado, gerando impacto positivo e desenvolvimento regional.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass p-6 rounded-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Valores</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {values.map((value, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    {value}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
