// src/components/FuelHeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';

import cardGreen from '../assets/hero-right/card-green.webp';
import cardRed from '../assets/hero-right/card-red.webp';
import cardBlack from '../assets/card-black.webp';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const HIGHLIGHTS = [
  'Modelo tradicional o bajo demanda',
  'Control total del consumo',
  'Red abierta a nivel nacional',
];

const METRICS = [
  { value: '100%', label: 'Deducible' },
  { value: 'SAT', label: 'Autorizada' },
  { value: '24/7', label: 'Dispersión' },
  { value: '1 CFDI', label: 'Mensual' },
];

const FuelHeroSection = ({ onOpenModal, onScrollToCalculator }) => {
  const handleQuoteClick = () => {
    if (onScrollToCalculator) {
      onScrollToCalculator();
    } else if (onOpenModal) {
      onOpenModal('');
    }
  };

  const handleDemoClick = () => {
    if (onOpenModal) {
      onOpenModal('');
    }
  };

  return (
    <section
      aria-label="Control de combustible empresarial"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#F4F8FB] via-[#EAF3FA] to-[#DCECF7] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Halo decorativo sutil con los tonos de marca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-onecard-sky/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[280px] w-[280px] rounded-full bg-onecard-blue/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12 lg:gap-8">
        {/* Columna Izquierda: Copy, Beneficios, CTAs y Métricas */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 lg:col-span-7"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-onecard-dark sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
          >
            Controla el combustible{' '}
            <span className="mt-1 block bg-gradient-to-r from-onecard-blue via-onecard-sky to-onecard-accent bg-clip-text text-transparent">
              de tu empresa, a tu manera
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Desde fondeo tradicional masivo hasta consumo bajo demanda, adapta
            la operación a tu negocio con control total y sin fricciones.
          </motion.p>

          {/* Lista de beneficios con checkmarks */}
          <motion.ul variants={itemVariants} className="space-y-2.5 pt-1">
            {HIGHLIGHTS.map((text) => (
              <li
                key={text}
                className="flex items-center gap-3 text-sm font-medium text-slate-700 sm:text-base"
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-onecard-sky/15 text-onecard-blue">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <span>{text}</span>
              </li>
            ))}
          </motion.ul>

          {/* Botones CTA */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={handleQuoteClick}
              className="group inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-onecard-blue to-onecard-sky px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-onecard-sky/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-onecard-sky/35 active:translate-y-0 sm:text-base"
            >
              Solicita una propuesta para tu flotilla
            </button>

            <button
              type="button"
              onClick={handleDemoClick}
              className="group inline-flex items-center justify-center gap-2 rounded-3xl border border-onecard-sky/40 bg-white/80 px-6 py-3.5 text-sm font-semibold text-onecard-blue backdrop-blur-sm transition-all duration-300 hover:border-onecard-sky hover:bg-white sm:text-base"
            >
              <span>Agenda una demo</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.div>

          {/* Barra Inferior de 4 Métricas */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid max-w-xl grid-cols-2 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/90 bg-white/90 py-4 shadow-sm backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0"
          >
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center justify-center px-3 py-2 text-center sm:py-0"
              >
                <span className="text-lg font-extrabold text-onecard-blue sm:text-xl">
                  {metric.value}
                </span>
                <span className="mt-0.5 text-xs font-medium text-slate-500">
                  {metric.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Composición Escalonada de las 3 Tarjetas */}
        <div className="relative flex h-[380px] w-full items-center justify-center select-none sm:h-[440px] lg:col-span-5 lg:h-[490px]">
          <div className="relative h-full w-full max-w-[440px]">
            {/* 1. Tarjeta Verde (Fondo Derecha) */}
            <motion.img
              src={cardGreen}
              alt="Tarjeta One Card Combustible Gasolina"
              initial={{ opacity: 0, x: 40, y: 24, rotate: 4 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -8, 0],
                rotate: 3,
              }}
              transition={{
                opacity: { duration: 0.7, delay: 0.35 },
                x: { duration: 0.7, delay: 0.35 },
                y: {
                  duration: 5.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: 0.8,
                },
              }}
              whileHover={{ y: -14, scale: 1.03, zIndex: 35 }}
              className="absolute right-[2%] top-[24%] z-10 w-[52%] cursor-pointer rounded-2xl object-contain shadow-xl transition-shadow duration-300 hover:shadow-2xl"
            />

            {/* 2. Tarjeta Negra (Centro) */}
            <motion.img
              src={cardBlack}
              alt="Tarjeta One Card Combustible Diésel"
              initial={{ opacity: 0, x: 25, y: 12, rotate: 2 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -10, 0],
                rotate: 1.5,
              }}
              transition={{
                opacity: { duration: 0.7, delay: 0.2 },
                x: { duration: 0.7, delay: 0.2 },
                y: {
                  duration: 4.6,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                  delay: 0.4,
                },
              }}
              whileHover={{ y: -16, scale: 1.04, zIndex: 35 }}
              className="absolute left-[27%] top-[12%] z-20 w-[53%] cursor-pointer rounded-2xl object-contain shadow-2xl transition-shadow duration-300 hover:shadow-2xl"
            />

            {/* 3. Tarjeta Roja (Frente Izquierda) */}
            <motion.img
              src={cardRed}
              alt="Tarjeta One Card Combustible Premium"
              initial={{ opacity: 0, x: -25, y: 10, rotate: -2 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -12, 0],
                rotate: -1,
              }}
              transition={{
                opacity: { duration: 0.7, delay: 0.05 },
                x: { duration: 0.7, delay: 0.05 },
                y: {
                  duration: 4.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                },
              }}
              whileHover={{ y: -18, scale: 1.05, zIndex: 35 }}
              className="absolute left-[3%] top-[2%] z-30 w-[54%] cursor-pointer rounded-2xl object-contain shadow-[0_24px_50px_-12px_rgba(0,37,62,0.35)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-12px_rgba(0,151,218,0.4)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FuelHeroSection;