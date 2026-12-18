// src/components/ContactSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const DISALLOWED_DOMAINS = [
  'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com',
  'icloud.com', 'live.com', 'msn.com', 'yahoo.es', 'hotmail.es',
];

const ESTADOS_MEXICO = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
  'Chihuahua', 'CDMX', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
  'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
  'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
  'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas',
];

const SF_STATE_DATA = {
  Aguascalientes: 'AG',
  'Baja California': 'BC',
  'Baja California Sur': 'BS',
  Campeche: 'CM',
  Chiapas: 'CS',
  Chihuahua: 'CH',
  CDMX: 'DF',
  Coahuila: 'CO',
  Colima: 'CL',
  Durango: 'DG',
  'Estado de México': 'ME',
  Guanajuato: 'GT',
  Guerrero: 'GR',
  Hidalgo: 'HG',
  Jalisco: 'JA',
  Michoacán: 'MI',
  Morelos: 'MO',
  Nayarit: 'NA',
  'Nuevo León': 'NL',
  Oaxaca: 'OA',
  Puebla: 'PB',
  Querétaro: 'QE',
  'Quintana Roo': 'QR',
  'San Luis Potosí': 'SL',
  Sinaloa: 'SI',
  Sonora: 'SO',
  Tabasco: 'TB',
  Tlaxcala: 'TL',
  Veracruz: 'VE',
  Yucatán: 'YU',
  Zacatecas: 'ZA',
};

const ContactSection = ({ initialEmail = '' }) => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formCardRef = useRef(null);
  const firstInputRef = useRef(null);
  const [isHighlighted, setIsHighlighted] = useState(false);
  
  useEffect(() => {
    const handleArrive = () => {
      setIsHighlighted(true);
      firstInputRef.current?.focus({ preventScroll: true });
      const timeout = setTimeout(() => setIsHighlighted(false), 1200);
      return () => clearTimeout(timeout);
    };
  
    window.addEventListener('contact-form:arrive', handleArrive);
    return () => window.removeEventListener('contact-form:arrive', handleArrive);
  }, []);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: initialEmail,
    celular: '',
    estado: '',
    empresa: '',
    empleados: '11-50',
    puesto: '',
    productos: ['Combustible'],
    ofrecenVales: 'No',
  });

  useEffect(() => {
    if (initialEmail) {
      setFormData((prev) => ({ ...prev, email: initialEmail }));
    }
  }, [initialEmail]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleProductToggle = (product) => {
    setFormData((prev) => {
      const exists = prev.productos.includes(product);
      const updated = exists
        ? prev.productos.filter((p) => p !== product)
        : [...prev.productos, product];
      return { ...prev, productos: updated };
    });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      !formData.nombre.trim() ||
      !formData.apellido.trim() ||
      !formData.celular.trim() ||
      !formData.empresa.trim() ||
      !formData.puesto.trim() ||
      !formData.estado
    ) {
      setErrorMsg('Por favor completa todos los campos obligatorios (*).');
      return;
    }

    if (!formData.email || !formData.email.includes('@')) {
      setErrorMsg('Ingresa un correo electrónico corporativo válido.');
      return;
    }

    const domain = formData.email.split('@')[1]?.toLowerCase();
    if (DISALLOWED_DOMAINS.includes(domain)) {
      setErrorMsg('Por favor usa un correo empresarial (ej. nombre@tuempresa.com).');
      return;
    }

    if (formData.productos.length === 0) {
      setErrorMsg('Selecciona al menos un producto de tu interés.');
      return;
    }

    const selectedState = SF_STATE_DATA[formData.estado];
    if (!selectedState) {
      setErrorMsg('El estado seleccionado no es válido.');
      return;
    }

    setIsSubmitting(true);

    const salesforceBody = new URLSearchParams();
    salesforceBody.append('oid', '00DDn000006DZc5');
    salesforceBody.append('retURL', 'https://soluciones.onecard.mx/gracias/');
    salesforceBody.append('country_code', 'MX');
    salesforceBody.append('first_name', formData.nombre);
    salesforceBody.append('last_name', formData.apellido);
    salesforceBody.append('email', formData.email);
    salesforceBody.append('mobile', formData.celular);
    salesforceBody.append('company', formData.empresa);
    salesforceBody.append('state_code', selectedState);

    const SF_EMPLOYEES_MAP = {
      '0-10': '<10',
      '11-50': '10 - 50',
      '51-100': '51 - 100',
      '101+': '101 - 250',
    };
    salesforceBody.append(
      '00NQP000007m9Mm',
      SF_EMPLOYEES_MAP[formData.empleados] || '<10'
    );

    formData.productos.forEach((prod) => {
      salesforceBody.append('00NQP000000QQlP', prod);
    });

    salesforceBody.append('lead_source', 'Google Ads');

    try {
      await fetch('https://webto.salesforce.com/servlet/servlet.WebToLead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: salesforceBody.toString(),
        mode: 'no-cors',
      });
    } catch (err) {
      console.error('Error enviando prospecto a Salesforce:', err);
    } finally {
      setIsSubmitting(false);
    }

    navigate('/gracias', {
      state: {
        name: `${formData.nombre} ${formData.apellido}`.trim(),
        email: formData.email,
      },
    });
  };

  const inputBaseClass =
    'w-full rounded-xl border border-white/10 bg-[#0A1A29]/90 px-4 py-3.5 text-sm text-white placeholder-slate-400/75 transition-all duration-200 focus:border-onecard-accent focus:bg-[#0D2337] focus:outline-none focus:ring-2 focus:ring-onecard-sky/30';

  return (
    <section
      id="solicitar-demo"
      aria-labelledby="contacto-heading"
      className="relative w-full scroll-mt-14 overflow-hidden bg-[#00121F] py-20 px-4 text-white sm:px-6 md:px-12 lg:py-24"
    >
      {/* Halos decorativos de marca */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-onecard-blue/25 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-96 rounded-full bg-onecard-sky/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Encabezado estilo réplica */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-slate-300 uppercase backdrop-blur-sm">
            <span className="text-onecard-accent">✦</span>
            SOLICITA TU DEMO
          </span>

          <h2
            id="contacto-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3rem] lg:leading-[1.15]"
          >
            ¿Listo para tomar control{' '}
            <span className="mt-1 block bg-gradient-to-r from-onecard-sky via-onecard-accent to-[#7DD3FC] bg-clip-text text-transparent">
              de los gastos de tu empresa?
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Completa el formulario y un especialista te contactará en menos de 24
            horas con una propuesta personalizada.
          </p>
        </motion.div>

        {/* Contenedor del Formulario */}
        <motion.form
          ref={formCardRef}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className={`mt-10 rounded-3xl border border-white/10 bg-gradient-to-b from-[#071B2B]/95 to-[#04121D]/98 p-6 shadow-[0_24px_80px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-9 lg:p-10 space-y-5 ${
            isHighlighted ? 'form-arrive-highlight' : ''
          }`}
        >
          {/* Fila 1: Nombre y Apellido */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="nombre" className="sr-only">Nombre *</label>
              <input
                ref={firstInputRef}
                id="nombre"
                type="text"
                name="nombre"
                required
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Nombre *"
                className={inputBaseClass}
              />
            </div>
            <div>
              <label htmlFor="apellido" className="sr-only">Apellido *</label>
              <input
                id="apellido"
                type="text"
                name="apellido"
                required
                value={formData.apellido}
                onChange={handleChange}
                placeholder="Apellido *"
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Fila 2: Correo electrónico y Celular */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="sr-only">Correo electrónico *</label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Correo electrónico *"
                className={inputBaseClass}
              />
            </div>
            <div>
              <label htmlFor="celular" className="sr-only">Celular *</label>
              <input
                id="celular"
                type="tel"
                name="celular"
                required
                value={formData.celular}
                onChange={handleChange}
                placeholder="Celular *"
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Fila 3: Estado de la República y Empresa */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="estado" className="sr-only">Estado de la República</label>
              <select
                id="estado"
                name="estado"
                required
                value={formData.estado}
                onChange={handleChange}
                className={`${inputBaseClass} cursor-pointer ${!formData.estado ? 'text-slate-400/75' : 'text-white'}`}
              >
                <option value="" disabled className="bg-[#071B2B] text-slate-400">
                  Estado de la República *
                </option>
                {ESTADOS_MEXICO.map((est) => (
                  <option key={est} value={est} className="bg-[#071B2B] text-white">
                    {est}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="empresa" className="sr-only">Empresa o razón social *</label>
              <input
                id="empresa"
                type="text"
                name="empresa"
                required
                value={formData.empresa}
                onChange={handleChange}
                placeholder="Empresa o razón social *"
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Fila 4: Número de empleados y Puesto */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="empleados" className="sr-only">Número de empleados</label>
              <select
                id="empleados"
                name="empleados"
                value={formData.empleados}
                onChange={handleChange}
                className={`${inputBaseClass} cursor-pointer`}
              >
                <option value="0-10" className="bg-[#071B2B]">0 - 10 empleados</option>
                <option value="11-50" className="bg-[#071B2B]">11 - 50 empleados</option>
                <option value="51-100" className="bg-[#071B2B]">51 - 100 empleados</option>
                <option value="101+" className="bg-[#071B2B]">101+ empleados</option>
              </select>
            </div>
            <div>
              <label htmlFor="puesto" className="sr-only">Puesto / Cargo *</label>
              <input
                id="puesto"
                type="text"
                name="puesto"
                required
                value={formData.puesto}
                onChange={handleChange}
                placeholder="Puesto / Cargo *"
                className={inputBaseClass}
              />
            </div>
          </div>

          {/* Fila 5: Productos y Vales */}
          <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                Producto de interés *
              </p>
              <div className="grid grid-cols-3 gap-2">
                {['Despensa', 'Combustible', 'Premios'].map((prod) => {
                  const isSelected = formData.productos.includes(prod);
                  return (
                    <button
                      key={prod}
                      type="button"
                      onClick={() => handleProductToggle(prod)}
                      className={`cursor-pointer rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'border-onecard-accent bg-onecard-sky/25 text-white shadow-sm shadow-onecard-sky/20'
                          : 'border-white/10 bg-[#0A1A29]/80 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '}
                      {prod}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                ¿Ya ofrecen vales actualmente?
              </p>
              <div className="grid grid-cols-2 gap-2">
                {['Sí', 'No'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, ofrecenVales: opt }))
                    }
                    className={`cursor-pointer rounded-xl border py-2.5 text-xs font-semibold transition-all duration-200 ${
                      formData.ofrecenVales === opt
                        ? 'border-onecard-accent bg-onecard-sky/25 text-white shadow-sm shadow-onecard-sky/20'
                        : 'border-white/10 bg-[#0A1A29]/80 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {errorMsg && (
            <p className="flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-300">
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </p>
          )}

          <div className="pt-2">
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-onecard-blue via-onecard-sky to-onecard-accent py-4 text-sm font-bold text-white shadow-lg shadow-onecard-sky/25 transition-all duration-300 hover:shadow-xl hover:shadow-onecard-sky/40 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {isSubmitting ? 'Enviando solicitud...' : 'Solicitar cotización →'}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;