import ContactCard from '@/components/ContactCard';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import UseCases from '@/components/UseCases';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950">
      {/* Fondo: degradado con la paleta de Datita (reemplaza al WebGL) */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[100lvh]">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#006581] opacity-50 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#6ae16a] opacity-20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#e8c827] opacity-15 blur-3xl" />
      </div>
      <div className="relative">
        <ContactCard />
        <UseCases />
      </div>
      <StickyWhatsApp />
    </main>
  );
}
