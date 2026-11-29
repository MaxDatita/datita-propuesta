'use client';

import { useEffect, useState } from 'react';
import { track, whatsappUrl } from '@/lib/contact';
import { WhatsAppIcon } from './icons';

/** Barra fija en mobile: aparece cuando el botón principal sale de pantalla. */
export default function StickyWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/85 px-4 pt-3 backdrop-blur-md transition-transform duration-300 sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      aria-hidden={!visible}
    >
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        onClick={() => track('click_whatsapp', { where: 'sticky' })}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-semibold text-white"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Escribime por WhatsApp
      </a>
    </div>
  );
}
