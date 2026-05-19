"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Qual o prazo de fabricação?",
    answer: "O prazo de fabricação varia de acordo com o tamanho e complexidade do projeto. Em média, projetos residenciais são entregues entre 15 a 30 dias úteis. Projetos maiores ou mais complexos podem ter prazos maiores, sempre informados previamente.",
  },
  {
    question: "Vocês trabalham com projetos personalizados?",
    answer: "Sim! Trabalhamos com projetos totalmente personalizados. Nossa equipe técnica faz a visita no local, realiza as medições e desenvolve uma solução sob medida para suas necessidades, respeitando as especificações arquitetônicas do seu projeto.",
  },
  {
    question: "Qual a diferença entre vidro temperado e comum?",
    answer: "O vidro temperado passa por um processo de aquecimento e resfriamento que o torna até 5 vezes mais resistente que o vidro comum. Além disso, quando quebra, se fragmenta em pequenos pedaços menos cortantes, oferecendo maior segurança. É obrigatório em aplicações como box de banheiro, guarda-corpos e portas.",
  },
  {
    question: "O ACM é resistente?",
    answer: "Sim! O ACM (Aluminium Composite Material) é um material composto por duas chapas de alumínio com núcleo de polietileno, oferecendo excelente resistência mecânica, durabilidade, isolamento térmico e acústico, além de resistência a intempéries e baixa necessidade de manutenção.",
  },
  {
    question: "Vocês fazem instalação?",
    answer: "Sim, realizamos a instalação completa com nossa equipe de técnicos especializados. A instalação profissional é fundamental para garantir a vedação correta, alinhamento perfeito e funcionamento adequado das esquadrias.",
  },
  {
    question: "Como solicitar orçamento?",
    answer: "Você pode solicitar um orçamento através do nosso WhatsApp (84) 99652-8092, por telefone (84) 3205-8038 ou pelo formulário de contato no site. Nossa equipe entrará em contato para agendar uma visita técnica gratuita.",
  },
  {
    question: "As esquadrias possuem garantia?",
    answer: "Sim, oferecemos garantia de fábrica para todos os nossos produtos. A garantia cobre defeitos de fabricação e problemas com o alumínio e acessórios. Consulte nossos consultores para mais detalhes sobre os termos de garantia.",
  },
  {
    question: "Qual a durabilidade das esquadrias de alumínio?",
    answer: "As esquadrias de alumínio têm vida útil superior a 25 anos quando bem cuidadas. O alumínio não enferruja, não descasca e mantém sua aparência por muito tempo. A manutenção é simples: apenas limpeza periódica com água e detergente neutro.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 lg:py-32 bg-card/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent font-medium">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 text-balance">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos produtos e serviços.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
