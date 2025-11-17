import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Galeria | Josi Crochê",
};

export default function GaleriaPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h2 className="text-2xl font-semibold text-[var(--brand-text)]">Galeria</h2>
      <p className="mt-2 text-[var(--brand-text)]/80">Selecione uma categoria e explore os trabalhos.</p>
      <div className="mt-6">
        <GalleryGrid />
      </div>
    </section>
  );
}