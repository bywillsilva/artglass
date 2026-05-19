"use client"

import { motion } from "framer-motion"
import { ArrowRight, Star, Building2, Users, CheckCircle } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full"
            >
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm text-muted-foreground">
                5.0 no Google • Desde 2007
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-balance">
              Excelência em{" "}
              <span className="text-gradient">Esquadrias de Alumínio</span>,
              {" "}Vidros e{" "}
              <span className="text-gradient">Portas ACM</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed text-pretty">
              Projetos sofisticados, acabamento impecável e soluções modernas 
              para transformar seu ambiente com qualidade premium.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://wa.me/5584996528092?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 rounded-sm text-base font-medium hover:bg-foreground/90 transition-all duration-300"
              >
                Solicitar Orçamento
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="tel:+558432058038"
                className="inline-flex items-center justify-center gap-2 border border-border px-8 py-4 rounded-sm text-base font-medium text-foreground hover:bg-secondary transition-all duration-300"
              >
                Ligar Agora
              </Link>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            <StatCard
              icon={<Building2 className="w-6 h-6" />}
              value="+18"
              label="Anos de Experiência"
              delay={0.4}
            />
            <StatCard
              icon={<Users className="w-6 h-6" />}
              value="+1000"
              label="Clientes Atendidos"
              delay={0.5}
            />
            <StatCard
              icon={<CheckCircle className="w-6 h-6" />}
              value="+2500"
              label="Projetos Executados"
              delay={0.6}
            />
            <StatCard
              icon={<Star className="w-6 h-6" />}
              value="5.0"
              label="Avaliação Google"
              delay={0.7}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function StatCard({
  icon,
  value,
  label,
  delay,
}: {
  icon: React.ReactNode
  value: string
  label: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="glass p-6 rounded-lg hover:bg-card/80 transition-all duration-300"
    >
      <div className="text-accent mb-4">{icon}</div>
      <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
        {value}
      </div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}
