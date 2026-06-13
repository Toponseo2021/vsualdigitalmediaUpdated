import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle2, X, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';

interface FAQQuestion {
  id: string;
  q: string;
  solution: React.ReactNode;
  warning: React.ReactNode;
  win: React.ReactNode;
}

interface FAQCategory {
  id: string;
  title: string;
  items: FAQQuestion[];
}

const FAQ: React.FC = () => {
  const { language } = useLanguage();
  
  // Custom states for Section 3 brief uploader
  const [briefFile, setBriefFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [intakeStatus, setIntakeStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEs = language === 'es';

  const badgeText = isEs ? "MÉTODOS DE CONVERSIÓN" : "REVENUE SPEED PROTOCOLS";
  const mainTitle = isEs ? "GANAMOS CUANDO TÚ GANAS." : "WE WIN WHEN YOU WIN.";
  const mainDesc = isEs 
    ? "Entendemos que los prospectos son tu principal necesidad. En este momento, tu competencia está obteniendo prospectos. ¿Cómo lo hacen? Lee nuestras preguntas frecuentes principales a continuación si deseas prospectos."
    : "We understand leads are your main need. Right now, your competition is getting leads. How do they do it? Read our top FAQ below if you want leads.";

  const categories: FAQCategory[] = [
    {
      id: "revenue-engine",
      title: isEs ? "SECCIÓN 1: EL MOTOR DE INGRESOS" : "SECTION 1: THE VSUAL REVENUE ENGINE",
      items: [
        {
          id: "faq-engine-1",
          q: isEs 
            ? "¿Qué es exactamente un \"Sistema de Ingresos de Rendimiento\"?" 
            : "What exactly is a \"Performance Revenue System\"?",
          solution: isEs ? (
            <>
              Piensa en un sitio web estándar como un espectacular físico en una calle vacía: simplemente se queda allí. Nuestro Sistema de Ingresos actúa como un <strong className="text-[#FF1493] font-bold">especialista digital 24/7</strong> integrado directamente en tu página. Capta al instante el <strong className="text-black font-extrabold">tráfico entrante de visitantes</strong>, califica su intención y abre un canal directo de comunicación antes de que abandonen tu sitio para buscar a un competidor.
            </>
          ) : (
            <>
              Think of a standard website like a physical billboard sitting on a quiet street—it just stands there. Our Revenue System acts like a digital, <strong className="text-[#FF1493] font-bold">24/7 specialist</strong> built directly into your page. It instantly <strong className="text-black font-extrabold">captures incoming visitor traffic</strong>, qualifies their intent, and opens a direct line of communication before they leave your site to look for a competitor.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Corres el riesgo de perder cuota de mercado frente a competidores más rápidos en tu zona. Cada día que tu sitio permanece estático, los clientes potenciales locales altamente calificados, las llamadas telefónicas directas y los ingresos que por naturaleza deberían pertenecer a tu negocio se escapan por completo sin que te des cuenta.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-900 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You risk bleeding market share to faster competitors in your area. Every day your site remains static, highly qualified local leads, direct phone calls, and revenue that should naturally belong to your business slip away completely unnoticed.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-900 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Dejas de perder ingresos por tasas de rebote de tráfico no optimizadas. Cada visitante es canalizado directamente a un embudo interactivo de conversión de alta velocidad diseñado para asegurar su negocio.
            </>
          ) : (
            <>
              You stop losing revenue to unoptimized traffic bounce rates. Every visitor is channeled straight into an interactive, high-speed conversion funnel engineered to secure their business.
            </>
          )
        },
        {
          id: "faq-engine-2",
          q: isEs
            ? "¿Qué es \"Speed-to-Lead\" y por qué es su enfoque central?"
            : "What is \"Speed-to-Lead\" and why is it your core focus?",
          solution: isEs ? (
            <>
              Cuando un prospecto en línea se pone en contacto con un negocio de servicios, está buscando soluciones inmediatas activamente. Si tu sistema tarda más de cinco minutos en responder, ese comprador hará clic instantáneamente en la siguiente opción de Google. <strong className="text-[#FF1493] font-bold">\"Speed-to-Lead\"</strong> significa que nuestro sistema <strong className="text-black font-extrabold">responde automáticamente por mensaje de texto a tus oportunidades web entrantes en menos de 5 segundos</strong>.
            </>
          ) : (
            <>
              When an online prospect reaches out to a service business, they are actively shopping around for immediate solutions. If your system takes longer than five minutes to reply, that buyer will instantly click the next option on Google. <strong className="text-[#FF1493] font-bold">"Speed-to-Lead"</strong> means our system automatically <strong className="text-black font-extrabold">text-messages your incoming web opportunities back in under 5 seconds</strong>.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Te pierdes la ventana crítica de interacción. Mientras estás ocupado o no disponible, los clientes potenciales están cerrando tratos activamente con el primer competidor que responde su teléfono, estancando tu crecimiento y desperdiciando tu generación de tráfico.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-900 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You miss the critical window of engagement. While you are busy or unavailable, prospects are actively closing deals with the first competitor who answers their phone, stalling your growth and wasting your traffic generation.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-900 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Ganas la atención del cliente y aseguras el contrato primero, mientras tus competidores locales siguen durmiendo, viajando entre obras o atendiendo otras llamadas.
            </>
          ) : (
            <>
              You win the client's attention and lock down the contract first, while your local competitors are still sleeping, traveling between job sites, or caught up on calls.
            </>
          )
        },
        {
          id: "faq-engine-3",
          q: isEs
            ? "¿Cómo funcionan sus Recepcionistas de IA y los Capturadores fuera de horario?"
            : "How do your AI Receptionists and After-Hours Captures work?",
          solution: isEs ? (
            <>
              Esta es una capa operativa inteligente y automatizada que monitorea tus canales de comunicación día y noche. Cuando un cliente potencial envía una consulta o escribe un mensaje de texto mucho después de las horas de oficina habituales, el sistema interactúa de inmediato, <strong className="text-[#FF1493] font-bold">responde dudas comunes de precios</strong>, e <strong className="text-black font-extrabold">inscribe citas calificadas</strong> directamente en el calendario de tu equipo.
            </>
          ) : (
            <>
              This is an intelligent, automated operational layer that monitors your communication channels day and night. When a prospect submits an inquiry or texts your line long after normal business hours, the system immediately engages, <strong className="text-[#FF1493] font-bold">answers common pricing questions</strong>, and <strong className="text-black font-extrabold">books qualified appointments</strong> straight onto your team's calendar.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Tu negocio prácticamente deja de funcionar a las 5 PM. Los navegantes de medianoche y los prospectos de emergencia de alto valor evitan tu marca por completo, provocando que pierdas ingresos valiosos fuera de horario frente a empresas que utilizan sistemas automatizados.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>Your business functionally shuts down at 5 PM. Midnight shoppers and high-value emergency leads bypass your brand completely, causing you to forfeit premium off-hours revenue to companies running automated systems.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Tu embudo de adquisición de clientes nunca se cierra. Tu empresa captura y registra clientes potenciales de gran valor fuera del horario laboral, dándote una enorme ventaja competitiva sin aumentar tus costos operativos.
            </>
          ) : (
            <>
              Your client-acquisition pipeline never closes. Your company seamlessly captures and logs high-value leads completely off the clock, giving you a massive market advantage without adding overhead.
            </>
          )
        }
      ]
    },
    {
      id: "value-investment",
      title: isEs ? "SECCIÓN 2: VALOR, INVERSIÓN Y CRECIMIENTO" : "SECTION 2: VALUE, INVESTMENT & GROWTH",
      items: [
        {
          id: "faq-val-1",
          q: isEs
            ? "¿Por qué su sistema requiere una mayor inversión que una plantilla de sitio web estándar?"
            : "Why does your system require a higher investment than a standard website template?",
          solution: isEs ? (
            <>
              Un diseñador web tradicional junta un diseño visual básico sobre una plantilla genérica, te entrega el acceso de administrador y termina la relación. Nosotros diseñamos <strong className="text-[#FF1493] font-bold">software de ingresos totalmente personalizado y altamente optimizado</strong> adaptado específicamente para tu mercado. Nuestra infraestructura es el resultado de <strong className="text-black font-extrabold">ingeniería de interfaz de primer nivel</strong>, despliegue de código localizado y un sólido sistema CRM trabajando en perfecta sincronía.
            </>
          ) : (
            <>
              A traditional web designer pieces together a basic visual layout on a generic template, hands over the admin login, and ends the partnership. We engineer <strong className="text-[#FF1493] font-bold">fully custom, highly optimized revenue software</strong> tailored specifically to your market framework. Our infrastructure represents <strong className="text-black font-extrabold">elite front-end engineering</strong>, localized code deployment, and robust client relationship management (CRM) systems working in unison.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Permaneces atrapado en un ciclo de volumen de clientes potenciales impredecible. Confiar en plantillas baratas limita tu escala operativa, deja expuestos los datos de tus clientes y te obliga a trabajar el doble para captar la atención básica del mercado.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-955 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You remain trapped in a cycle of unpredictable lead volume. Relying on cheap templates limits your operational scale, leaves your customer data exposed, and forces you to work twice as hard to capture basic market attention.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-955 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Un sitio de plantilla estándar es un gasto operativo recurrente y estático. Nuestra arquitectura de ingeniería de conversión es un motor activo de ingresos construido para escalar tu flujo de trabajo y asegurar tu dominio del mercado local.
            </>
          ) : (
            <>
              A standard template site is a static, recurring operational expense. Our custom engineered architecture is an active revenue generator built to scale your workflow and secure local market dominance.
            </>
          )
        },
        {
          id: "faq-val-2",
          q: isEs
            ? "¿Está este diseño optimizado para respaldar un crecimiento empresarial estable?"
            : "Is this layout optimized to support stable business growth?",
          solution: isEs ? (
            <>
              La infraestructura está diseñada exclusivamente en torno a métricas de crecimiento escalables. En lugar de pagar a una agencia las tarifas mensuales habituales solo por alojar una página lenta, nuestros sistemas integrados proporcionan una identidad de marca premium y a la medida, respaldada por <strong className="text-[#FF1493] font-bold">mecánicas de captación continua de prospectos</strong> y <strong className="text-black font-extrabold">motores de protección de llamadas perdidas con respuesta por texto</strong>.
            </>
          ) : (
            <>
              The infrastructure is engineered directly around scalable growth metrics. Instead of paying an agency standard monthly maintenance fees simply to host a slow page, our integrated systems provide a premium, bespoke brand identity backed by <strong className="text-[#FF1493] font-bold">continuous lead-capture mechanics</strong> and <strong className="text-black font-extrabold">missed-call text-back protection engines</strong>.
            </>
          ),
          warning: isEs ? (
            <>
              <p>El crecimiento de tu negocio sigue completamente estancado. Sin medidas de seguridad automatizadas en su lugar, continúas perdiendo llamadas valiosas, dejando pasar oportunidades de proyectos escalables que de otro modo expandirían tu mercado local.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>Your business growth remains completely stagnant. Without automated safeguards in place, you continue to drop valuable incoming calls, missing scalable project opportunities that could otherwise expand your local territory.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              El volumen absoluto de oportunidades perdidas recuperadas y las citas programadas de inmediato cubre rápidamente los costos de la infraestructura de software de tu sistema.
            </>
          ) : (
            <>
              The sheer volume of recovered missed opportunities and automated immediate bookings quickly covers the system's ongoing software infrastructure costs.
            </>
          )
        },
        {
          id: "faq-val-3",
          q: isEs
            ? "¿Qué pasa si estoy lanzando con un presupuesto de configuración inicial más ajustado?"
            : "What if I am launching on a tighter, entry-level setup budget?",
          solution: isEs ? (
            <>
              Creamos soluciones hechas a la medida para empresas en etapa inicial listas para crecer. Si tu infraestructura operativa aún no requiere una suite de automatización multicanal completa, desplegamos nuestro <strong className="text-[#FF1493] font-bold">marco de lanzamiento estratégico de una sola página</strong> equipado con métricas de calificación de alta conversión.
            </>
          ) : (
            <>
              We build tailored solutions for early-stage companies ready to grow. If your operational infrastructure doesn't require a fully integrated multi-channel automation suite yet, we deploy our <strong className="text-[#FF1493] font-bold">targeted single-page launch framework</strong> equipped with high-conversion vetting metrics.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Retrasas tu lanzamiento inicial innecesariamente. Esperar hasta poder financiar un diseño empresarial robusto mantiene a tu negocio completamente invisible en línea, permitiendo que nuevas empresas agresivas aseguren posicionamiento de búsqueda local antes que tú.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You delay your initial launch unnecessarily. Waiting until you can fund a massive enterprise layout keeps your business completely invisible online, allowing aggressive start-ups to lock down local search rankings ahead of you.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Obtienes el mismo diseño visual de primer nivel y la misma cobertura de fugas de tráfico, calibrados a un alcance de despliegue accesible para que puedas comenzar a escalar de inmediato.
            </>
          ) : (
            <>
              You gain the exact same world-class visual design layout and traffic leak protection, calibrated perfectly to an accessible deployment scope so you can start scaling immediately.
            </>
          )
        }
      ]
    },
    {
      id: "vsual-partnership",
      title: isEs ? "SECCIÓN 3: EL PROCESO DE SOCIEDAD VSUAL" : "SECTION 3: THE VSUAL PARTNERSHIP PROCESS",
      items: [
        {
          id: "faq-part-1",
          q: isEs
            ? "¿Mantendré la propiedad completa de mis activos de diseño y arquitectura de mi sistema?"
            : "Will I retain full ownership of my design assets and system architecture?",
          solution: isEs ? (
            <>
              Sí, absolutamente. No rentamos nuestras plataformas de software, ni bloqueamos tu información tras restricciones de agencias, ni te comprometemos a contratos largos y obligatorios. Una vez concluido el despliegue del sistema, <strong className="text-[#FF1493] font-bold">cada bloque de código personalizado</strong>, boceto estructural y <strong className="text-black font-extrabold">base de datos de clientes te pertenece al 100%</strong>.
            </>
          ) : (
            <>
              Yes, absolutely. We do not lease our software platforms, lock your data behind proprietary agency restrictions, or tie you into long-term mandatory contracts. Once your dedicated system deployment is finished, <strong className="text-[#FF1493] font-bold">every custom code block</strong>, structural design wireframe, and <strong className="text-black font-extrabold">customer database belongs entirely to you</strong>.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Corres el riesgo de convertirte en rehén digital de las agencias tradicionales. Retrasar la propiedad/dominio significa que continúas pagando renta en plataformas web alquiladas donde posees cero plusvalía estructural o activos de clientes en el backend.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You run the risk of becoming digitally hostage to typical agencies. Delaying ownership means you continue paying rent on leased website platforms where you own zero structural equity or backend customer assets.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Retienes la plusvalía absoluta y el control independiente de tu escaparate digital y tus propiedades de bases de datos de clientes.
            </>
          ) : (
            <>
              You retain absolute equity and independent control over your digital storefront and customer data properties.
            </>
          )
        },
        {
          id: "faq-part-2",
          q: isEs
            ? "¿Cómo trabajamos juntos para escalar mi presencia local?"
            : "How do we work together to scale my local presence?",
          solution: isEs ? (
            <>
              Gestionamos nuestros proyectos a través de un esquema de 4 fases altamente estructurado: <strong className="text-[#FF1493] font-bold">Planeación Estratégica</strong> integral, <strong className="text-[#FF1493] font-bold">Diseño de Conceptos en Figma</strong> de alta fidelidad, <strong className="text-black font-extrabold">Desarrollo de Bloques de Código</strong> personalizado y <strong className="text-black font-extrabold">Pruebas rigurosas de Aseguramiento de Calidad</strong>. Tras el lanzamiento, monitoreamos las tasas de conversión para optimizar el rendimiento.
            </>
          ) : (
            <>
              We manage our builds through a highly structured, 4-phase milestone blueprint: comprehensive <strong className="text-[#FF1493] font-bold">Strategic Planning</strong>, high-fidelity <strong className="text-[#FF1493] font-bold">Figma Concept Design</strong>, custom <strong className="text-black font-extrabold">Block-Code Development</strong>, and thorough <strong className="text-black font-extrabold">Quality Assurance Testing</strong>. Once launched, we actively track system conversion rates to optimize structural performance.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Sigues abrumado tratando de administrar tu propio conjunto de tecnologías. Intentar coordinar sistemas web por tu cuenta te quita el foco de tu verdadera profesión de campo, ralentizando tus operaciones de servicio y estancando la producción.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>You remain overwhelmed trying to manage your own technology stack. Attempting to stitch together web systems yourself takes your focus away from your actual field trade, slowing down your service operations and bottlenecking field production.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Cuentas con un equipo de ingeniería acreditado y de primer nivel manejando todo tu entorno digital, permitiendo que tu equipo se concentre únicamente en atender el volumen de clientes y realizar un trabajo excepcional.
            </>
          ) : (
            <>
              You have a highly rated, fully accredited engineering team handling your entire digital tech stack, allowing your team to focus exclusively on handling volume and executing outstanding work.
            </>
          )
        },
        {
          id: "faq-part-3",
          q: isEs
            ? "¿Ya tienes un plan de proyecto o notas listas?"
            : "Already have a project plan or notes ready?",
          solution: isEs ? (
            <>
              Si ya tienes un plan escrito, una lista de ideas o una descripción de lo que quieres, puedes <strong className="text-[#FF1493] font-bold">subir tu documento aquí mismo</strong>. Nuestro equipo leerá tus notas personalmente para entender exactamente qué necesita tu negocio.
            </>
          ) : (
            <>
              If you already have a written plan, a list of ideas, or a description of what you want, you can <strong className="text-[#FF1493] font-bold">upload your document right here</strong>. Our team will read through your notes personally to understand exactly what your business needs.
            </>
          ),
          warning: isEs ? (
            <>
              <p>Guardarte tus notas o intentar resolver los detalles técnicos por tu cuenta solo te retrasa. Cada día que esperas para enviárnoslo es otro día que tu competencia local sigue quedándose con los prospectos en tu área.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nada cambia hasta que tomas medidas.</p>
            </>
          ) : (
            <>
              <p>Holding onto your notes or trying to figure out the technical details on your own just slows you down. Every day you wait to send it over is another day your local competition keeps taking the leads in your area.</p>
              <p className="mt-2 font-black italic uppercase tracking-wider text-red-950 border-t border-red-200/50 pt-2 text-[10px]">Nothing changes until you take action.</p>
            </>
          ),
          win: isEs ? (
            <>
              Convertimos tus ideas directamente en un sistema en funcionamiento que engancha nuevos clientes y lleva prospectos directamente a tu teléfono. No tienes que preocuparte por los detalles técnicos; nosotros nos encargamos de todo.
            </>
          ) : (
            <>
              <strong>We take your ideas and turn them directly into a working system that hooks new customers and brings leads straight to your phone. You don't have to worry about the tech details—we handle everything.</strong>
            </>
          )
        }
      ]
    }
  ];

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (extension === 'pdf' || extension === 'doc' || extension === 'docx') {
      setBriefFile(file);
      setIntakeStatus('idle');
    } else {
      alert(isEs ? "Por favor sube solo archivos PDF, DOC o DOCX." : "Please upload only PDF, DOC or DOCX files.");
    }
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBriefFile(null);
    setIntakeStatus('idle');
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBriefSubmit = () => {
    if (!briefFile) {
      alert(isEs ? "Por favor selecciona o arrastra un archivo antes de continuar." : "Please select or drop a brief file before submitting.");
      return;
    }

    setIntakeStatus('uploading');
    setUploadProgress(10);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIntakeStatus('success');
          return 100;
        }
        return prev + 15;
      });
    }, 200);
  };

  return (
    <Layout bgColor="bg-white">
      <div className="pt-36 pb-24 bg-white text-slate-900 min-h-screen relative overflow-hidden">
        
        {/* Soft Pink Decoration Underneath */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-[#FF1493]/5 rounded-full blur-[140px] pointer-events-none -translate-y-12"></div>

        {/* ==================================================================
            SECTION 1: HEADER SECTION
            ================================================================== */}
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center mb-16 sm:mb-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ff1393]/10 border border-[#ff1393]/20 rounded-full text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] mb-5 animate-pulse"
          >
            <Sparkles size={11} className="text-[#ff1393]" />
            {badgeText}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-[#0F172A] mb-6 uppercase"
          >
            {mainTitle}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-600 font-sans text-xs sm:text-sm md:text-base font-normal max-w-2xl mx-auto leading-relaxed border-b border-slate-100 pb-12"
          >
            {mainDesc}
          </motion.p>
        </div>

        {/* ==================================================================
            SECTION 2: ACCORDION INTERACTIVE ENGINE MATRIX
            ================================================================== */}
        <div className="max-w-4xl mx-auto px-6 sm:px-8 mb-24 relative z-10">
          <div className="space-y-16 sm:space-y-24">
            {categories.map((category) => (
              <div key={category.id} className="pt-2">
                
                {/* Visual Section Divider Banner */}
                <div className="border-b border-slate-200 pb-4 mb-6 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#ff1393]" />
                  <h2 className="text-xs font-mono font-black uppercase text-slate-500 tracking-widest leading-none">
                    {category.title}
                  </h2>
                </div>

                {/* Question List Accordion Group */}
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <details 
                      key={item.id} 
                      className="group border border-[#E2E8F0] rounded-2xl bg-white transition-all duration-300 open:shadow-sm"
                    >
                      <summary className="flex items-center justify-between cursor-pointer select-none px-6 py-5 focus:outline-none list-none [&::-webkit-details-marker]:hidden">
                        <span className="text-[#0F172A] group-hover:text-[#FF1493] group-open:text-[#FF1493] font-display font-bold text-sm sm:text-base leading-snug transition-colors duration-200 pr-4">
                          {item.q}
                        </span>
                        
                        {/* Interactive Plus to X rotation sign */}
                        <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-[#E2E8F0] bg-white text-[#FF1493] group-hover:bg-[#FF1493]/10 group-open:rotate-45 transition-transform duration-300 font-mono text-sm leading-none select-none">
                          +
                        </span>
                      </summary>

                      {/* Accordion Expansion Block Content */}
                      <div className="px-6 pb-6 pt-5 space-y-5 font-sans leading-relaxed border-t border-[#E2E8F0] bg-slate-50/10">
                        {/* 1. OUR STRATEGIC SOLUTION */}
                        <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col gap-3">
                          <div className="flex">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF1493]/10 border border-[#FF1493]/20 rounded-full text-[9px] font-mono font-black uppercase tracking-widest text-[#FF1493]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FF1493] animate-pulse" />
                              {isEs ? "NUESTRA SOLUCIÓN ESTRATÉGICA" : "OUR STRATEGIC SOLUTION"}
                            </span>
                          </div>
                          <div className="text-[#334155] leading-relaxed text-xs sm:text-sm font-sans pt-1">
                            {item.solution}
                          </div>
                        </div>

                        {/* 2. THE COST OF DELAY */}
                        <div className="p-5 rounded-xl bg-[#FEF2F2] border border-[#FEE2E2] flex flex-col gap-3 shadow-sm">
                          <div className="flex">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-red-100 border border-red-200/60 rounded-full text-[9px] font-mono font-black uppercase tracking-widest text-[#991B1B]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#991B1B]" />
                              {isEs ? "EL COSTO DE DEMORARSE // SI ESPERAS" : "THE COST OF DELAY // IF YOU WAIT"}
                            </span>
                          </div>
                          <div className="text-[#991B1B] leading-relaxed text-xs sm:text-sm font-sans">
                            {item.warning}
                          </div>
                        </div>

                        {/* 3. WHAT'S IN IT FOR YOU? + HOW YOU WIN */}
                        <div className="p-5 rounded-xl bg-[#F0FDF4] border border-[#DCFCE7] flex flex-col gap-3 shadow-sm">
                          <div className="flex">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-green-100 border border-green-200/60 rounded-full text-[9px] font-mono font-black uppercase tracking-widest text-[#166534]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#166534]" />
                              {isEs ? "¿QUÉ GANAS TÚ? + CÓMO GANAS" : "WHAT'S IN IT FOR YOU? + HOW YOU WIN"}
                            </span>
                          </div>
                          <div className="text-[#166534] leading-relaxed text-xs sm:text-sm font-semibold font-sans">
                            {item.win}
                          </div>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* ==================================================================
            SECTION 3: CONTEXTUAL ROUTER FOR INBOUND INQUIRIES
            ================================================================== */}
        <div className="max-w-4xl mx-auto px-6 sm:px-8 mt-12 relative z-10">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#ff1393]/5 rounded-full blur-[60px] pointer-events-none -translate-y-12"></div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Left Column: Direct Title Descriptor */}
              <div className="md:col-span-6">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A] uppercase tracking-tighter leading-tight mb-4">
                  {isEs ? "¿YA TIENES UN PLAN O NOTAS?" : "ALREADY HAVE A PLAN OR NOTES?"}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-sm">
                  {isEs 
                    ? "Envíanos tus notas, ideas o planes de proyecto aquí mismo. Los leeremos personalmente y construiremos un sistema diseñado para llevar prospectos directamente a tu negocio."
                    : "Send us your project notes, ideas, or plans right here. We will read through them personally and build a system designed to bring leads straight to your business."}
                </p>
              </div>

              {/* Right Column: Dynamic Drag and Drop Attachment Box */}
              <div className="md:col-span-6 flex flex-col justify-end">
                <div 
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 transition-all duration-250 text-center cursor-pointer flex flex-col items-center justify-center relative ${
                    isDragOver 
                      ? 'border-[#ff1393] bg-[#ff1393]/5' 
                      : briefFile 
                        ? 'border-emerald-500/50 bg-emerald-500/[0.02]' 
                        : 'border-[#E2E8F0] bg-white hover:border-[#ff1393]/35 hover:bg-slate-50'
                  }`}
                >
                  <input 
                     type="file"
                     ref={fileInputRef}
                     onChange={handleFileChange}
                     accept=".pdf,.doc,.docx"
                     className="hidden"
                  />

                  {briefFile ? (
                    <div className="w-full flex flex-col items-center">
                      <div className="bg-emerald-500/10 text-emerald-600 p-3 rounded-full mb-3 shadow-inner border border-emerald-500/20">
                        <FileText size={24} />
                      </div>
                      <span className="text-xs font-black text-slate-800 block max-w-xs truncate mb-1">
                        {briefFile.name}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest block mb-4">
                        {(briefFile.size / 1024).toFixed(1)} KB
                      </span>
                      
                      <button 
                        type="button"
                        onClick={clearFile}
                        className="absolute top-2.5 right-2.5 p-1 text-slate-500 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-full border border-slate-800 cursor-pointer transition-all"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="bg-slate-100 border border-slate-200 text-slate-500 p-3.5 rounded-full mb-3.5 hover:text-[#ff1393] hover:bg-[#ff1393]/15 transition-colors">
                        <Upload size={20} />
                      </div>
                      <h4 className="text-xs font-black tracking-wider text-[#0F172A] uppercase mb-1 font-mono">
                        {isEs ? "ENVÍANOS TU PLAN (PDF, DOC)" : "SEND US YOUR PLAN (PDF, DOC)"}
                      </h4>
                      <p className="text-[10px] text-slate-500 font-medium font-sans">
                        {isEs ? "Arrastra y suelta tu archivo aquí, o haz clic para examinar" : "Drag and drop your file here, or click to browse"}
                      </p>
                    </>
                  )}
                </div>

                {/* File Uploading and Status Alerts */}
                {intakeStatus === 'uploading' && (
                  <div className="mt-4 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center text-[10px] font-mono font-bold uppercase tracking-wider text-pink-600 mb-1.5">
                      <span>SYNCING BRIEF ATTACHMENT...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#ff1393] transition-all duration-150 rounded-full"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {intakeStatus === 'success' && (
                  <div className="mt-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 p-4 rounded-2xl flex items-start gap-3 shadow-inner">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <h5 className="text-xs font-black uppercase tracking-wider mb-0.5 text-emerald-800">
                        {isEs ? "PROPUESTA DE ENVÍO RECIBIDA" : "DESIGN BRIEF INGESTED SUCCESSFULLY"}
                      </h5>
                      <p className="text-[10px] leading-relaxed text-emerald-600">
                        {isEs 
                          ? "Nuestros ingenieros de marca están examinando tu documento de especificaciones. Nos pondremos en contacto."
                          : "Your specifications are inside our strategic intake queue. Our engineering desk is mapping them directly."}
                      </p>
                    </div>
                  </div>
                )}

                {/* Inbound Intake Bottom Trigger Button */}
                {intakeStatus !== 'success' && (
                  <button
                    type="button"
                    onClick={handleBriefSubmit}
                    disabled={intakeStatus === 'uploading'}
                    className="w-full mt-4 py-4 rounded-xl bg-[#ff1393] hover:bg-[#1E293B] text-white font-black uppercase text-xs tracking-widest shadow-lg shadow-[#ff1393]/15 transition-all text-center border-none cursor-pointer flex items-center justify-center gap-2"
                  >
                    {intakeStatus === 'uploading' 
                      ? (isEs ? "ENVIANDO..." : "INGESTING...") 
                      : (isEs ? "ENVIAR MI PLAN A VSUAL ➔" : "SEND MY PLAN TO VSUAL ➔")}
                  </button>
                )}

                {/* Caption Privacy Anchor */}
                <p id="privacy-caption-faq" className="text-[9px] text-slate-400 leading-relaxed mt-4 font-sans font-medium">
                  {isEs 
                    ? "Recopilamos tu información de contacto para poder comunicarnos contigo. Tus documentos están completamente seguros, protegidos y se mantienen 100% privados."
                    : "We collect your contact info so we can reach out to you. Your documents are completely safe, protected, and kept 100% private."}
                </p>

              </div>

            </div>

          </div>
        </div>

      </div>
    </Layout>
  );
};

export default FAQ;
