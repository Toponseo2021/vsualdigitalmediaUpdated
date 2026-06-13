import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { language } = useLanguage();

  // Define English pillars content
  const pillarsEN = [
    {
      id: "01",
      category: "GROWTH & PERFORMANCE",
      title: "DOMINATE YOUR LOCAL MARKET",
      body: "We position your business directly in front of high-intent customers the exact second they are ready to buy. No vanity metrics—just premium local traffic engineered to crush your competitors, maximize your ROI, and keep your phones ringing consistently with ready-to-pay clients.",
      tags: ["Inbound Lead Velocity", "High-Ticket Ads", "Market Domination", "Predictable Revenue"]
    },
    {
      id: "02",
      category: "SOFTWARE ENGINEERING",
      title: "THE HIGH-CONVERTING DIGITAL STOREFRONT",
      body: "We build lightning-fast, ultra-premium web systems engineered to turn casual traffic into locked-in revenue. Designed to instantly build trust, bypass mobile friction, and turn cold visitors into booked appointments automatically so you never leave money on the table.",
      tags: ["Instant Mobile Loading", "Zero Friction Booking", "Enterprise Security", "Competitor Crushing UI"]
    },
    {
      id: "03",
      category: "AI & AUTOMATION",
      title: "THE 24/7 INVISIBLE SALES FORCE",
      body: "Stop losing revenue to missed calls or slow text replies. We deploy smart AI workflows that instantly capture incoming leads, handle scheduling, and nurture client requests around the clock—giving your customers an instant response while you make money in your sleep.",
      tags: ["Instant Lead Capture", "Missed-Call Recovery", "Auto-Scheduling AI", "Zero Wasted Overhead"]
    },
    {
      id: "04",
      category: "PRODUCT DESIGN",
      title: "ELITE BRAND INFRASTRUCTURE",
      body: "Premium pricing requires premium presentation. We completely elevate your brand's digital authority so you can seamlessly command top-dollar rates, effortlessly attract high-value clientele, and position your operation as the undisputed, world-class leader in your industry.",
      tags: ["Premium Market Pricing", "Instant Authority UI", "High-End Asset Design", "Irresistible Brand Image"]
    }
  ];

  // Define Spanish pillars content
  const pillarsES = [
    {
      id: "01",
      category: "CRECIMIENTO Y RENDIMIENTO",
      title: "DOMINA TU MERCADO LOCAL",
      body: "Posicionamos tu empresa directamente frente a clientes de alta intención en el segundo exacto en que están listos para comprar. Sin métricas de vanidad: solo tráfico local premium diseñado para aplastar a tus competidores, maximizar tu ROI y mantener tus teléfonos sonando constantemente con clientes listos para pagar.",
      tags: ["Velocidad de Prospectos", "Anuncios de Alto Valor", "Dominación del Mercado", "Ingresos Predecibles"]
    },
    {
      id: "02",
      category: "INGENIERÍA DE SOFTWARE",
      title: "EL ESCAPARATE DIGITAL DE ALTA CONVERSIÓN",
      body: "Construimos sistemas web ultrarrápidos y de calidad premium, diseñados para convertir el tráfico casual en ingresos asegurados. Diseñados para generar confianza instantánea, eliminar la fricción móvil y convertir automáticamente a los visitantes fríos en citas reservadas para que nunca dejes dinero sobre la mesa.",
      tags: ["Carga Móvil Instantánea", "Reserva sin Fricciones", "Seguridad Empresarial", "Diseño para Aplastar Competidores"]
    },
    {
      id: "03",
      category: "IA Y AUTOMATIZACIÓN",
      title: "LA FUERZA DE VENTAS INVISIBLE 24/7",
      body: "Deja de perder ingresos por llamadas perdidas o respuestas lentas a mensajes de texto. Desplegamos flujos de trabajo de IA inteligentes que capturan instántaneamente los prospectos entrantes, gestionan la programación y nutren las solicitudes de los clientes las 24 horas del día, ofreciendo una respuesta instantánea mientras ganas dinero mientras duermes.",
      tags: ["Captura de Prospectos al Instante", "Recuperación de Llamadas Perdidas", "IA de Autoprogramación", "Cero Gastos Generales Desperdiciados"]
    },
    {
      id: "04",
      category: "DISEÑO DE PRODUCTO",
      title: "INFRAESTRUCTURA DE MARCA ELITE",
      body: "Los precios premium requieren una presentación premium. Elevamos por completo la autoridad digital de tu marca para que puedas cobrar tarifas premium sin problemas, atraer sin esfuerzo a clientes de alto valor y posicionar tu operación como el líder indiscutible y de clase mundial en tu industria.",
      tags: ["Precios de Mercado Premium", "Interfaz de Autoridad Instantánea", "Diseño de Activos de Alta Gama", "Imagen de Marca Irresistible"]
    }
  ];

  // Define English tech capability stack
  const techEN = [
    {
      id: "01",
      title: "Web Design & Development",
      description: "High-performance, architecture-driven websites engineered for conversion speed and SEO dominance.",
      tags: ["React", "Next.js", "Vite", "SEO"]
    },
    {
      id: "02",
      title: "Software Development",
      description: "Custom SaaS engineering and enterprise software solutions designed for global scalability.",
      tags: ["SaaS", "Cloud", "API", "Full-Stack"]
    },
    {
      id: "03",
      title: "AI & Automation",
      description: "Neural marketing and automated operations that eliminate repetitive tasks and scale intelligence.",
      tags: ["AI", "Automation", "Efficiency", "Logic"]
    },
    {
      id: "04",
      title: "Agentic Solutions",
      description: "Autonomous AI agents that function as digital workers within your existing software ecosystem.",
      tags: ["Agents", "LLM", "Autonomy", "AI"]
    },
    {
      id: "05",
      title: "GoHighLevel CRM",
      description: "The ultimate business command center deployed and automated for maximum lead velocity.",
      tags: ["CRM", "GHL", "Leads", "Automation"]
    },
    {
      id: "06",
      title: "Business Growth Eco-System",
      description: "Integrating performance tracking, CRM automation, and funnel logic into one scalable system.",
      tags: ["Growth", "LTV", "Funnel", "Scale"]
    }
  ];

  // Define Spanish tech capability stack
  const techES = [
    {
      id: "01",
      title: "Diseño y Desarrollo Web",
      description: "Sitios web de alto rendimiento y orientados a la arquitectura, diseñados para velocidad de conversión y dominio SEO.",
      tags: ["React", "Next.js", "Vite", "SEO"]
    },
    {
      id: "02",
      title: "Desarrollo de Software",
      description: "Ingeniería de SaaS personalizada y soluciones de software de nivel empresarial diseñadas para escala global.",
      tags: ["SaaS", "Cloud", "API", "Full-Stack"]
    },
    {
      id: "03",
      title: "IA y Automatización",
      description: "Marketing neuronal y operaciones automatizadas para eliminar tareas repetitivas y escalar inteligencia corporativa.",
      tags: ["IA", "Automatización", "Eficiencia", "Lógica"]
    },
    {
      id: "04",
      title: "Soluciones Agénticas",
      description: "Agentes de IA autónomos que funcionan como trabajadores digitales dentro de tu ecosistema de software existente.",
      tags: ["Agentes", "LLM", "Autonomía", "IA"]
    },
    {
      id: "05",
      title: "CRM GoHighLevel",
      description: "El centro de comando empresarial definitivo implementado y automatizado para la velocidad máxima de prospectos.",
      tags: ["CRM", "GHL", "Leads", "Automatización"]
    },
    {
      id: "06",
      title: "Ecosistema de Crecimiento",
      description: "Integración de métricas de rendimiento, automatización de CRM y lógica de embudos en un sistema escalable único.",
      tags: ["Crecimiento", "LTV", "Embudo", "Escala"]
    }
  ];

  const pillars = language === 'es' ? pillarsES : pillarsEN;
  const techStack = language === 'es' ? techES : techEN;

  return (
    <Layout bgColor="bg-white" className="bg-white text-zinc-900">
      {/* Premium Light Mode Canvas Wrapper */}
      <div className="w-full bg-white text-zinc-900 font-sans selection:bg-[#eb008b]/10 selection:text-[#eb008b] antialiased">
        
        {/* SECTION 1 CONTENT CONTAINER */}
        <div className="max-w-7xl mx-auto pt-36 pb-20 px-6 md:px-12 h-auto">
          
          {/* Subheader and Titles Header Block */}
          <div className="mb-12 h-auto">
            {/* 2. SUB-HEADER: VSUALDIGITALMEDIA // EXPERTISE */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.25em] text-zinc-400 mb-4"
            >
              <span id="sub-header-brand">VSUALDIGITALMEDIA</span>
              <span className="text-[#eb008b] font-extrabold">//</span>
              <span className="text-[#eb008b] font-black tracking-[0.25em]">EXPERTISE</span>
            </motion.div>

            {/* 3. MAIN SECTION TITLE: OUR CAPABILITIES */}
            <motion.h1 
              id="services-section-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl font-black font-display text-[#111111] uppercase tracking-tight mb-3 leading-none text-left"
            >
              OUR CAPABILITIES
            </motion.h1>

            {/* SUBTITLE: ENGINEERED SYSTEMS DESIGNED TO CAPTURE MARKET SHARE */}
            <motion.p 
              id="services-section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[11px] md:text-xs font-black uppercase tracking-[0.22em] text-[#eb008b] leading-normal text-left"
            >
              ENGINEERED SYSTEMS DESIGNED TO CAPTURE MARKET SHARE
            </motion.p>
          </div>

          {/* Swiss Modernist Layout Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="w-full h-px bg-zinc-200 origin-left mb-16 md:mb-20"
          />

          {/* 4. GRID LAYOUT: Clean 2x2 content grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 h-auto">
            {pillars.map((pillar, index) => (
              <motion.div
                id={`services-pillar-card-${pillar.id}`}
                key={pillar.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex flex-col justify-between pt-8 border-t border-zinc-200 hover:border-[#eb008b] transition-all duration-550 h-auto pb-6"
              >
                <div className="h-auto">
                  {/* Category Identifier Block: Number & Category */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-zinc-400 uppercase">
                      <span className="text-[#eb008b] font-extrabold group-hover:text-[#eb008b] transition-colors">{pillar.id}</span>
                      <span className="mx-2 text-zinc-300">|</span>
                      {pillar.category}
                    </span>
                  </div>

                  {/* Pillar Bold Headline Title */}
                  <h3 className="text-xl md:text-2xl font-black tracking-wide text-[#111111] uppercase mb-4 font-display group-hover:text-[#eb008b] transition-all duration-300 text-left">
                    {pillar.title}
                  </h3>

                  {/* Body Copy Text Box: Strictly auto/content-fit height */}
                  <div className="h-auto">
                    <p className="text-[#333333] text-sm md:text-base leading-relaxed mb-8 text-left font-sans">
                      {pillar.body}
                    </p>
                  </div>
                </div>

                {/* Sub-block container for tag capsules & conversion actions */}
                <div className="mt-auto h-auto">
                  {/* Tag Capsules Matrix */}
                  <div className="flex flex-wrap gap-2.5 h-auto">
                    {pillar.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-zinc-600 bg-zinc-50 border border-zinc-200/80 rounded px-3.5 py-1.5 transition-all duration-300 hover:bg-[#eb008b]/5 hover:text-[#eb008b] hover:border-[#eb008b]/30 cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Custom Premium Pillar Action Integration with Pink Accents */}
                  <div className="mt-8 pt-5 border-t border-dashed border-zinc-100 flex items-center justify-between group-hover:border-[#eb008b]/20 transition-all duration-500">
                    <Link 
                      to="/build" 
                      className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#eb008b] hover:text-[#111111] transition-colors"
                    >
                      <span>{language === 'es' ? 'INICIAR PROYECTO' : 'INITIATE PILLAR'}</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

        {/* SECTION 2: IN-DEPTH TECHNICAL ECOSYSTEM (UNDERNEATH) */}
        <div className="w-full bg-zinc-50 border-t border-zinc-200 py-24 px-6 md:px-12 h-auto">
          <div className="max-w-7xl mx-auto h-auto">
            
            {/* Technical Subheader & Titles */}
            <div className="mb-12 h-auto">
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-mono font-bold uppercase tracking-[0.25em] text-zinc-400 mb-4">
                <span>VSUALDIGITALMEDIA</span>
                <span className="text-[#eb008b] font-extrabold">//</span>
                <span className="text-[#eb008b] font-black tracking-[0.25em]">{language === 'es' ? 'NÚCLEO TECNOLÓGICO' : 'CORE ECOSYSTEM'}</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black font-display text-[#111111] uppercase tracking-tight mb-3">
                {language === 'es' ? 'ALCANCE TÉCNICO DETALLADO' : 'DEEP TECHNICAL ECOSYSTEM'}
              </h2>
              
              <p className="text-[11px] md:text-xs font-black uppercase tracking-[0.22em] text-[#eb008b] leading-normal">
                {language === 'es' ? 'SISTEMAS E INFRAESTRUCTURA PARA ESCALABILIDAD EMPRESARIAL REAL' : 'UNDERLYING SYSTEM INFRASTRUCTURE SPECIFIED FOR ENTERPRISE VELOCITY'}
              </p>
            </div>

            {/* Swiss Grid Line separator */}
            <div className="w-full h-px bg-zinc-200 mb-12" />

            {/* 5. GRID LAYOUT 2: Clean 3-column deep tech ecosystem grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-auto">
              {techStack.map((tech, idx) => (
                <motion.div
                  id={`services-tech-card-${tech.id}`}
                  key={tech.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white border border-zinc-200 rounded-xl p-8 hover:border-[#eb008b]/40 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 flex flex-col justify-between h-auto"
                >
                  <div className="h-auto">
                    {/* Compact Number Indicator */}
                    <div className="flex items-center gap-1 mb-5">
                      <span className="text-xs font-mono font-bold text-[#eb008b]">[{tech.id}]</span>
                      <span className="h-px bg-zinc-200 flex-grow" />
                    </div>

                    {/* Technical block title */}
                    <h4 className="text-lg font-black uppercase text-[#111111] tracking-wide mb-3 text-left">
                      {tech.title}
                    </h4>

                    {/* Technical block description */}
                    <p className="text-[#333333] text-xs md:text-sm leading-relaxed mb-6 text-left">
                      {tech.description}
                    </p>
                  </div>

                  {/* Compact small tech labels block */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 h-auto">
                    {tech.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] font-mono font-bold uppercase tracking-wider text-zinc-500 bg-zinc-100/75 border border-zinc-200/60 rounded px-2.5 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
}
