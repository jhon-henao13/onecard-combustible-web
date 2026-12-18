// src/components/CTASection.jsx
import React from 'react';
import { motion } from 'framer-motion';

import cardGreen from '../assets/hero-right/card-green.webp';
import cardRed from '../assets/hero-right/card-red.webp';
import cardBlack from '../assets/card-black.webp';

const CTASection = ({ onOpenModal }) => {
  const handleQuoteClick = () => {
    if (typeof onOpenModal === 'function') {
      onOpenModal('');
    }
  };

  return (
    <section
      aria-label="Cotización de combustible empresarial"
      className="relative w-full py-4 sm:py-8 lg:pt-16 lg:pb-32 px-4 sm:px-6 md:px-12 bg-[#001422] text-white overflow-x-clip"
    >
      {/* Halos ambientales de marca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-onecard-blue/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-onecard-sky/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-5 lg:gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-[#041D2E] via-[#06253B] to-[#041C2C] px-5 py-8 sm:px-10 sm:pb-24 sm:pt-10 lg:px-12 lg:py-16 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl overflow-visible"
        >
          {/* IZQUIERDA: 3 Tarjetas Escalonadas */}
          <div className="relative flex-shrink-0 w-[248px] sm:w-[260px] h-[175px] sm:h-[185px] mb-24 sm:mb-32 lg:mb-0 lg:mr-12 xl:mr-14 lg:-my-12 select-none">
            {/* 1. Tarjeta Verde (Fondo Derecha) */}
            <motion.img
              src={cardGreen}
              alt="Tarjeta One Card Combustible Gasolina"
              initial={{ opacity: 0, x: 18, y: 12, rotate: 4 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 3 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.25 }}
              animate={{ y: [0, -5, 0] }}
              whileHover={{ y: -10, scale: 1.04, zIndex: 35 }}
              className="absolute right-1 sm:-right-5 top-[74px] sm:top-20 z-10 w-[124px] sm:w-[150px] h-auto cursor-pointer rounded-xl object-contain shadow-xl transition-shadow duration-300"
            />

            {/* 2. Tarjeta Negra (Centro) */}
            <motion.img
              src={cardBlack}
              alt="Tarjeta One Card Combustible Diésel"
              initial={{ opacity: 0, x: 12, y: 8, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 1.5 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              animate={{ y: [0, -7, 0] }}
              whileHover={{ y: -12, scale: 1.05, zIndex: 35 }}
              className="absolute left-[62px] sm:left-[78px] top-10 sm:top-12 z-20 w-[128px] sm:w-[150px] h-auto cursor-pointer rounded-xl object-contain shadow-2xl transition-shadow duration-300"
            />

            {/* 3. Tarjeta Roja (Frente Izquierda) */}
            <motion.img
              src={cardRed}
              alt="Tarjeta One Card Combustible Premium"
              initial={{ opacity: 0, x: -12, y: 6, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: -1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.05 }}
              animate={{ y: [0, -8, 0] }}
              whileHover={{ y: -14, scale: 1.06, zIndex: 35 }}
              className="absolute left-1 sm:left-1 top-1 sm:top-0 z-30 w-[134px] sm:w-[160px] h-auto cursor-pointer rounded-xl object-contain shadow-[0_20px_40px_-10px_rgba(0,0,0,0.65)] transition-shadow duration-300"
            />
          </div>

          {/* CENTRO: Título y Subtítulo */}
          <div className="flex-1 text-center lg:text-left space-y-2 sm:space-y-2.5 max-w-xl">
            <h2 className="text-[1.45rem] sm:text-3xl lg:text-[2.05rem] font-bold tracking-tight text-white leading-[1.2]">
              ¿Listo para deducir el{' '}
              <span className="bg-gradient-to-r from-onecard-sky via-onecard-accent to-[#7DD3FC] bg-clip-text text-transparent">
                100% en gasolina?
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300/85">
              Solicita tu cotización sin compromiso y recibe una propuesta en
              menos de 24 horas.
            </p>
          </div>

          {/* DERECHA: Botón Píldora "Cotizar ahora →" */}
          <div className="w-full sm:w-auto flex-shrink-0">
            <motion.button
              type="button"
              onClick={handleQuoteClick}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F2F7FC] hover:bg-white px-6 sm:px-7 py-3.5 text-sm sm:text-[15px] font-bold text-onecard-blue shadow-[0_0_32px_rgba(242,247,252,0.25)] hover:shadow-[0_0_40px_rgba(0,183,235,0.45)] transition-all duration-300"
            >
              <span>Cotizar ahora</span>
              <span
                aria-hidden="true"
                className="text-base font-semibold text-onecard-sky transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;