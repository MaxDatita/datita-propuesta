'use client';

import Image from 'next/image';
import { CAL_URL, PHONE, VCARD_URL, track, whatsappUrl } from '@/lib/contact';
import { CalendarIcon, ContactIcon, PhoneIcon, WhatsAppIcon } from './icons';

const secondary =
  'flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-1 py-3 text-xs font-medium leading-tight text-white/90 backdrop-blur transition hover:bg-white/10 active:scale-95';

export default function ContactCard() {
  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-6"
      style={{
        paddingTop: 'max(2.5rem, calc(env(safe-area-inset-top) + 1rem))',
        paddingBottom: 'max(2.5rem, calc(env(safe-area-inset-bottom) + 1rem))',
      }}
    >
      <div className="w-full max-w-sm text-center">
        <Image src="/logoHero.webp" alt="Datita" width={683} height={384} priority className="mx-auto mb-4 h-20 w-auto sm:h-24" />

        {/* Retrato flotante tipo tarjeta, con tinte sutil de la paleta */}
        <div className="portrait-float relative mx-auto w-52 [@media(max-height:700px)]:w-40 sm:w-52">
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#006581] via-[#6ae16a]/60 to-[#e8c827]/50 opacity-40 blur-2xl"
          />
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/15 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
            <Image
              src="/retratomonocromo.png"
              alt="Maxi Chamas"
              fill
              sizes="208px"
              priority
              className="object-cover object-top"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-[#006581] via-transparent to-[#6ae16a] opacity-30 mix-blend-color"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#e8c827]/15 via-transparent to-transparent mix-blend-soft-light"
            />
            <div aria-hidden className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
          </div>
        </div>

        <h1 className="mt-5 text-3xl font-bold text-white">Hola, soy Maxi 👋🏼</h1>
        <p className="mt-1 text-sm font-medium uppercase tracking-widest text-emerald-300">Datita · IA para negocios</p>

        <p className="mt-4 text-base leading-relaxed text-white/80">
          Automatizo las tareas repetitivas de tu negocio con IA: atención por WhatsApp, turnos, presupuestos y
          reportes. <span className="text-white">Vos te enfocás en vender.</span>
        </p>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('click_whatsapp', { where: 'hero' })}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-4 text-lg font-semibold text-white shadow-[0_10px_40px_rgba(37,211,102,0.35)] transition hover:bg-[#20bd5a] active:scale-[0.98]"
        >
          <WhatsAppIcon />
          Escribime por WhatsApp
        </a>

        <div className="mt-3 grid grid-cols-3 gap-3">
          <a
            href={CAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('click_cal', { where: 'hero' })}
            className={secondary}
          >
            <CalendarIcon />
            Agendar
          </a>
          <a href={VCARD_URL} download onClick={() => track('save_contact')} className={secondary}>
            <ContactIcon />
            Guardar contacto
          </a>
          <a href={`tel:+${PHONE}`} onClick={() => track('call')} className={secondary}>
            <PhoneIcon />
            Llamar
          </a>
        </div>

        <p className="mt-5 text-xs text-white/50">Respondo en el día · Atención remota en toda Argentina</p>

        <a href="#que-hago" className="mt-6 inline-block text-xs text-white/40 transition hover:text-white/70">
          Ver qué puedo automatizar ↓
        </a>
      </div>
    </section>
  );
}
