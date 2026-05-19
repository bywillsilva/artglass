"use client"

import { motion } from "framer-motion"

const projects = [
  {
    title: "Residência Alphaville",
    category: "Esquadrias de Alumínio",
    description: "Projeto completo de esquadrias para residência de alto padrão.",
  },
  {
    title: "Edifício Comercial",
    category: "Fachada de Vidro",
    description: "Fachada em pele de vidro com design contemporâneo.",
  },
  {
    title: "Casa de Praia",
    category: "Guarda-corpo",
    description: "Guarda-corpos em vidro temperado com vista para o mar.",
  },
  {
    title: "Apartamento Luxo",
    category: "Box e Cortina de Vidro",
    description: "Projeto integrado de box e cortina de vidro.",
  },
  {
    title: "Loja Conceito",
    category: "Portas ACM",
    description: "Fachada em ACM com portas automatizadas.",
  },
  {
    title: "Cobertura Duplex",
    category: "Esquadrias Premium",
    description: "Projeto exclusivo de esquadrias de alta performance.",
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="py-24 lg:py-32 bg-card/50">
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
            Projetos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Galeria de Projetos
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Conheça alguns dos projetos executados pela ArtGlass 
            com excelência e qualidade premium.
          </p>
        </motion.div>

        {/* Projects Grid - Masonry Style */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-lg ${
                index === 0 || index === 3 ? "sm:row-span-2" : ""
              }`}
            >
              <div 
                className={`bg-gradient-to-br from-secondary/50 to-muted/30 ${
                  index === 0 || index === 3 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                {/* Placeholder visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl font-bold text-muted-foreground/10 group-hover:scale-110 transition-transform duration-700">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-xs uppercase tracking-wider text-accent">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-foreground mt-1">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
