"use client";
import Link from "next/link";
import Image from "next/image";
import logo from "@/app/imagens/logo sem fundo.png";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--brand-cream)]/80 backdrop-blur border-b border-[var(--brand-rose-light)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="Josi Crochê" width={44} height={44} priority />
          <span className="text-xl font-semibold text-[var(--brand-text)]">Josi Crochê</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/galeria" className="text-[var(--brand-text)] hover:text-[var(--brand-rose)]">
            Galeria
          </Link>
          <Link href="/sobre" className="text-[var(--brand-text)] hover:text-[var(--brand-rose)]">
            Sobre
          </Link>
          <Link href="/encomendas" className="text-[var(--brand-text)] hover:text-[var(--brand-rose)]">
            Encomendas
          </Link>
        </nav>
      </div>
    </header>
  );
}