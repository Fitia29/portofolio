import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="fr">
      <body className="gutter grid min-h-screen content-center justify-items-start gap-6 antialiased">
        <h1 className="font-display text-[clamp(40px,7vw,104px)] leading-none font-bold tracking-[-.045em]">Cette page n’existe pas</h1>
        <p className="text-lg text-mist">L’adresse est peut-être incorrecte, ou la page a été déplacée.</p>
        {/* Lien simple : cette page est servie hors de l'application. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="text-link py-3 text-lg">
          Revenir au portfolio
        </a>
      </body>
    </html>
  );
}
