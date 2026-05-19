"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Suzana Augusta Figueiredo Lucena",
    role: "Local Guide",
    content: "Empresa séria, comprometida e que faz tudo com muito zelo e responsabilidade. Fizemos portas de alumínio e a porta principal da casa em ACM, ficou tudo perfeito. A porta de ACM superou nossas expectativas, linda e com excelente acabamento. Os profissionais são educados, organizados e trabalham muito bem. Parabéns!",
    rating: 5,
  },
  {
    name: "João Moura",
    role: "Cliente",
    content: "As esquadrias de alumínio e vidros da minha casa no residencial Alphaville Pium foram fornecidas pela ArtGlass. A obra foi muito bem executada pela equipe técnica da empresa, cumprindo os prazos e com excelente acabamento.",
    rating: 5,
  },
  {
    name: "ITP M",
    role: "Local Guide",
    content: "Só tenho a agradecer pela atenção que me deram desde o primeiro atendimento. Os profissionais da ArtGlass são especiais. Equipe muito educada, solícita e perfeccionista, desde o atendente, gerente, técnicos e instaladores. Entregaram o produto antes do prazo combinado. Minha cortina de vidro ficou perfeita! Procurei um defeito e não encontrei!",
    rating: 5,
  },
  {
    name: "Martin Ferro",
    role: "Cliente",
    content: "Trabalho de excelência! Profissionais competentes e comprometidos com a qualidade. Recomendo a todos que buscam esquadrias de alto padrão.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="avaliacoes" className="py-24 lg:py-32 bg-card/50">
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
            Avaliações
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Depoimentos reais de clientes que confiaram na ArtGlass 
            para realizar seus projetos.
          </p>
          
          {/* Google Rating */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-accent fill-accent" />
              ))}
            </div>
            <span className="text-xl font-bold text-foreground">5.0</span>
            <span className="text-muted-foreground">no Google</span>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-lg relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                {`"${testimonial.content}"`}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-accent">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
