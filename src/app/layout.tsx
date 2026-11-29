import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Automatizo las tareas repetitivas de tu negocio con IA: atención por WhatsApp, turnos, presupuestos y reportes. Escribime y lo charlamos.";

// viewport-fit=cover: el fondo ocupa también el notch y la barra de navegación
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://propuesta.datitatech.com"),
  title: "Maxi · Datita — IA para tu negocio",
  description,
  openGraph: {
    title: "Maxi · Datita — IA para tu negocio",
    description,
    url: "/",
    siteName: "Datita",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/retratomonocromo.png", width: 1092, height: 1441, alt: "Maxi de Datita" }],
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Datita" },
  keywords: "inteligencia artificial, IA, automatización, transformación digital, DatitaTech, Maxi Chamas",
  icons: {
    icon: '/Logofavicom.png',
    shortcut: '/Logofavicom.png',
    apple: '/Logofavicom.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
