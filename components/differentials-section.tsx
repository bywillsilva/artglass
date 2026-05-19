"use client"

import { motion } from "framer-motion"
import { 
  Award, 
  Users, 
  Wrench, 
  Shield, 
  Clock, 
  Gem,
  Ruler,
  CheckCircle,
  HeartHandshake,
  Sparkles
} from "lucide-react"

const differentials = [
  {
    icon: Award,
    title: "Alto Padrão de Acabamento",
    description: "Produtos com acabamento premium e atenção aos mínimos detalhes.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento Personalizado",
    description: "Consultoria especializada para entender e atender suas necessidades.",
  },
  {
    icon: Users,
    title: "Equipe Especializada",
    description: "Profissionais qualificados e em constante treinamento.",
  },
  {
    icon: Wrench,
    title: "Instalação Profissional",
    description: "Instalação executada por técnicos experientes e capacitados.",
  },
  {
    icon: Gem,
    title: "Materiais Premium",
    description: "Utilizamos apenas materiais de primeira linha e fornecedores certificados.",
  },
  {
    icon: Sparkles,
    title: "Tecnologia e Precisão",
    description: "Maquinário moderno para cortes precisos e acabamentos perfeitos.",
  },
  {
    icon: Clock,
    title: "Compromisso com Prazos",
    description: "Planejamento eficiente e cumprimento rigoroso dos prazos acordados.",
  },
  {
    icon: CheckCircle,
    title: "Excelência em Execução",
    description: "Processos padronizados que garantem qualidade consistente.",
  },
  {
    icon: Ruler,
    title: "Soluções Sob Medida",
    description: "Projetos personalizados para atender especificações únicas.",
  },
  {
    icon: Shield,
    title: "Segurança e Qualidade",
    description: "Produtos que seguem todas as normas técnicas de segurança.",
  },
]

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="py-24 lg:py-32">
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
            Diferenciais
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Por que escolher a ArtGlass?
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Conheça os diferenciais que fazem da ArtGlass referência 
            em esquadrias de alumínio no Rio Grande do Norte.
          </p>
        </motion.div>

        {/* Differentials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group glass p-5 rounded-lg hover:bg-card/80 transition-all duration-300 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
