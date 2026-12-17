// src/components/BenefitsSection.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BENEFITS_DATA = {
  company: {
    ctaLabel: 'Solicitar cotización',
    items: [
      {
        title: 'Deducible de impuestos con un solo CFDI mensual.',
        icon: 'receipt',
      },
      {
        title: 'Funciona como prestación a empleados o para fines operativos.',
        icon: 'briefcase',
      },
      {
        title: 'Plataforma web para generar tarjetas, administrar saldos y reportes.',
        icon: 'dashboard',
      },
      {
        title: 'Controles administrativos personalizados por empresa.',
        icon: 'sliders',
      },
      {
        title: 'Personalización de tarjeta según las necesidades del cliente.',
        icon: 'card',
      },
      {
        title: 'Autocontrol total en la dispersión de fondos.',
        icon: 'wallet',
      },
      {
        title: 'Geolocalización en la comprobación de cada carga.',
        icon: 'pin',
      },
      {
        title: 'Reportes de Business Intelligence para tomar mejores decisiones.',
        icon: 'chart',
      },
    ],
  },
  employees: {
    ctaLabel: 'Solicitar cotización',
    items: [
      {
        title: 'Cargas ágiles y sin fricciones en estaciones de servicio.',
        icon: 'fuel',
      },
      {
        title: 'Saldo disponible al instante sin depender de reembolsos largos.',
        icon: 'zap',
      },
      {
        title: 'Aceptación amplia para traslados operativos o prestación.',
        icon: 'shieldCheck',
      },
      {
        title: 'Consulta rápida de movimientos y saldo desde el celular.',
        icon: 'smartphone',
      },
      {
        title: 'Menor carga operativa al evitar guardar y escanear tickets sueltos.',
        icon: 'checkCircle',
      },
      {
        title: 'Mayor seguridad frente al manejo de efectivo en ruta.',
        icon: 'lock',
      },
      {
        title: 'Reglas claras de uso y horarios definidas por la empresa.',
        icon: 'clock',
      },
      {
        title: 'Experiencia moderna y respaldada para cada jornada.',
        icon: 'sparkles',
      },
    ],
  },
};

const BenefitIcon = ({ type }) => {
  const icons = {
    receipt: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"
      />
    ),
    briefcase: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
      />
    ),
    dashboard: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z"
      />
    ),
    sliders: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
      />
    ),
    card: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
      />
    ),
    wallet: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
      />
    ),
    pin: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </>
    ),
    chart: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    ),
    fuel: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
    zap: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
    shieldCheck: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    ),
    smartphone: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
      />
    ),
    checkCircle: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
    lock: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    ),
    clock: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
    sparkles: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    ),
  };

  return (
    <svg
      className="h-4 w-4 text-onecard-accent transition-transform duration-300 group-hover:scale-110"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {icons[type] || icons.checkCircle}
    </svg>
  );
};

const BenefitsSection = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState('company');
  const currentData = BENEFITS_DATA[activeTab];

  const handleQuoteRequest = () => {
    if (onOpenModal) {
      onOpenModal('');
    }
  };

  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-heading"
      className="relative w-full overflow-hidden bg-[#001829] py-20 px-4 text-white sm:px-6 md:px-12 lg:py-28"
    >
      {/* Resplandores ambientales con la paleta One Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[680px] -translate-x-1/2 rounded-full bg-onecard-blue/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[260px] w-[420px] rounded-full bg-onecard-sky/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Encabezado Superior Centrado */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          {/* Badge VENTAJAS */}
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-slate-300 uppercase backdrop-blur-sm">
            VENTAJAS
          </span>

          {/* Título Principal */}
          <h2
            id="beneficios-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Beneficios para{' '}
            <span className="bg-gradient-to-r from-onecard-sky via-onecard-accent to-[#7DD3FC] bg-clip-text text-transparent">
              todos
            </span>
          </h2>

          {/* Subtítulo */}
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Tu empresa optimiza costos y tu equipo tiene la mejor experiencia en
            cada carga de combustible.
          </p>

          {/* Selector Segmentado: Tu empresa / Tus empleados */}
          <div
            role="tablist"
            aria-label="Tipo de beneficiario"
            className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-[#072438]/90 p-1.5 shadow-inner backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'company'}
              onClick={() => setActiveTab('company')}
              className={`relative flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                activeTab === 'company'
                  ? 'text-onecard-dark'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {activeTab === 'company' && (
                <motion.span
                  layoutId="activeBenefitTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                Tu empresa
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'employees'}
              onClick={() => setActiveTab('employees')}
              className={`relative flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                activeTab === 'employees'
                  ? 'text-onecard-dark'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {activeTab === 'employees' && (
                <motion.span
                  layoutId="activeBenefitTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-md"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                Tus empleados
              </span>
            </button>
          </div>
        </motion.div>

        {/* Contenedor Principal de Beneficios (2 Columnas) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-b from-[#08263C]/90 to-[#051B2B]/95 p-6 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-9 lg:p-11"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2"
            >
              {currentData.items.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  className="group flex items-start gap-4 rounded-xl p-1.5 transition-colors duration-200 hover:bg-white/[0.03]"
                >
                  <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-onecard-sky/25 bg-onecard-blue/25 transition-all duration-300 group-hover:border-onecard-accent/60 group-hover:bg-onecard-sky/20">
                    <BenefitIcon type={item.icon} />
                  </div>
                  <p className="text-sm leading-relaxed font-medium text-slate-200 transition-colors duration-200 group-hover:text-white sm:text-[15px]">
                    {item.title}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Divisor inferior + Enlace Solicitar cotización */}
          <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={handleQuoteRequest}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-200 transition-colors duration-200 hover:text-onecard-accent"
            >
              <span>{currentData.ctaLabel}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;