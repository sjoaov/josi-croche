import HomePreviewGrid from "@/components/HomePreviewGrid";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <section>
      <Hero />
      <div className="mx-auto max-w-5xl px-4">
        <HomePreviewGrid />
        <div className="mt-8 flex justify-center">
          <a href="/galeria" className="rounded-full border border-[var(--brand-rose)] px-6 py-3 text-[var(--brand-rose)] hover:bg-[var(--brand-cream)]">
            Ver mais
          </a>
        </div>
      </div>
    </section>
  );
}
