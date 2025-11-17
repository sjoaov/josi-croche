import Link from "next/link";

export const metadata = {
  title: "Encomendas | Josi Crochê",
};

export default function EncomendasPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h2 className="text-2xl font-semibold text-[var(--brand-text)]">Faça sua encomenda</h2>
      <p className="mt-2 text-[var(--brand-text)]/80">Escolha o canal que preferir. Respondo o quanto antes.</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link href="https://wa.me/5511985573620" className="rounded-full bg-[var(--brand-rose)] px-6 py-3 text-white hover:bg-[var(--brand-rose-dark)]">WhatsApp</Link>
        <Link href="https://www.instagram.com/josi.croche.1" className="rounded-full border border-[var(--brand-rose)] px-6 py-3 text-[var(--brand-rose)] hover:bg-[var(--brand-cream)]">Instagram</Link>
        <Link href="https://linktr.ee/josi_croche" className="rounded-full border border-[var(--brand-rose)] px-6 py-3 text-[var(--brand-rose)] hover:bg-[var(--brand-cream)]">Linktree</Link>
      </div>
      <div className="mt-8 rounded-xl border border-[var(--brand-rose-light)] bg-[var(--brand-cream)] p-4 text-sm text-[var(--brand-text)]/80">
        Dicas para agilizar: descreva a peça desejada, cores, medidas e prazo.
      </div>
    </section>
  );
}