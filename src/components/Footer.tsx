import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--brand-rose-light)] bg-[var(--brand-cream)]">
      <div className="mx-auto max-w-5xl px-4 py-6 space-y-3 divide-y divide-[var(--brand-rose-light)]">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-4 text-sm">
            <Link href="https://wa.me/5511985573620" className="text-[var(--brand-rose)] hover:underline">WhatsApp</Link>
            <Link href="https://www.instagram.com/josi.croche.1" className="text-[var(--brand-rose)] hover:underline">Instagram</Link>
            <Link href="https://linktr.ee/josi_croche" className="text-[var(--brand-rose)] hover:underline">Linktree</Link>
          </div>
        </div>
        <div className="grid grid-cols-3 items-center pt-3 text-xs">
          <span className="text-[var(--brand-text)]">© {year} Josi Crochê</span>
          <span className="text-[var(--brand-text)] text-center">Made by João Victor de Souza</span>
          <span />
        </div>
      </div>
    </footer>
  );
}