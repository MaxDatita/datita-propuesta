'use client';

import { CAL_URL, WEB_URL, track, whatsappUrl } from '@/lib/contact';
import { ExternalIcon, WhatsAppIcon } from './icons';

const cases = [
  {
    emoji: '💬',
    title: 'Atención por WhatsApp 24/7',
    text: 'Un asistente que responde consultas, pasa precios y toma pedidos aunque estés ocupado.',
  },
  {
    emoji: '📅',
    title: 'Turnos y recordatorios',
    text: 'Tus clientes reservan solos y reciben recordatorios automáticos. Menos ausencias.',
  },
  {
    emoji: '🧾',
    title: 'Presupuestos y facturas',
    text: 'Generá presupuestos en segundos y dejá de copiar datos a mano entre planillas.',
  },
  {
    emoji: '📊',
    title: 'Reportes automáticos',
    text: 'Ventas, stock y gastos resumidos en tu celular, sin armar Excel cada semana.',
  },
];

export default function UseCases() {
  return (
    <section id="que-hago" className="px-6 pb-32 pt-16 sm:pb-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">¿Qué puedo automatizar en tu negocio?</h2>
        <p className="mt-2 text-center text-white/60">Algunos ejemplos. Tocá el que te interese y lo charlamos.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {cases.map((c) => (
            <a
              key={c.title}
              href={whatsappUrl(`Hola Maxi, te escribo por tu tarjeta. Me interesa: ${c.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_whatsapp', { where: c.title })}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-400/40 hover:bg-white/10"
            >
              <div className="text-2xl">{c.emoji}</div>
              <h3 className="mt-2 font-semibold text-white">{c.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/70">{c.text}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
                <WhatsAppIcon className="h-4 w-4" /> Consultar
              </span>
            </a>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold text-white">Sobre Datita</h2>
          <p className="mt-3 leading-relaxed text-white/75">
            Ayudamos a empresas y emprendedores a usar la Inteligencia Artificial para hacer más con menos: diseñamos
            soluciones prácticas, a medida, y te acompañamos hasta que funcionan.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_whatsapp', { where: 'footer' })}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:bg-[#20bd5a] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> Escribime por WhatsApp
            </a>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_cal', { where: 'footer' })}
              className="w-full rounded-2xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Agendar una llamada
            </a>
          </div>
        </div>

        <a
          href={WEB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-10 flex w-fit items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200"
        >
          Visitar datitatech.com <ExternalIcon className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
