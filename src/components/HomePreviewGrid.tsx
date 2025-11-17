"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import tapeteR1 from "@/app/galeria/tapete r1.jpg";
import tapetesRosas from "@/app/galeria/tapetes rosas.jpg";
import sousplatVermelho from "@/app/galeria/sousplat vermelho.jpg";

type Item = {
  id: string;
  title: string;
  description: string;
  image: any;
};

export default function HomePreviewGrid() {
  const items: Item[] = [
    { id: "tapete-r1-1", title: "Tapete R1", description: "Detalhe artesanal", image: tapeteR1 },
    { id: "tapetes-rosas-1", title: "Tapetes Rosas", description: "Conjunto decorativo", image: tapetesRosas },
    { id: "sousplat-1", title: "Sousplat Vermelho", description: "Mesa posta", image: sousplatVermelho },
    { id: "tapete-r1-2", title: "Tapete R1", description: "Detalhe artesanal", image: tapeteR1 },
    { id: "tapetes-rosas-2", title: "Tapetes Rosas", description: "Conjunto decorativo", image: tapetesRosas },
    { id: "sousplat-2", title: "Sousplat Vermelho", description: "Mesa posta", image: sousplatVermelho },
    { id: "tapete-r1-3", title: "Tapete R1", description: "Detalhe artesanal", image: tapeteR1 },
    { id: "tapetes-rosas-3", title: "Tapetes Rosas", description: "Conjunto decorativo", image: tapetesRosas },
    { id: "sousplat-3", title: "Sousplat Vermelho", description: "Mesa posta", image: sousplatVermelho }
  ];
  const refs = useRef<HTMLDivElement[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            e.target.classList.remove("opacity-0", "translate-y-4");
          }
        });
      },
      { threshold: 0.1 }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="mt-10 relative">
      <div className="max-h-[520px] overflow-hidden relative">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                if (el) refs.current[i] = el;
              }}
              className="opacity-0 translate-y-4 transition-all duration-700"
            >
            <button className="text-left rounded-2xl border border-[var(--brand-rose-light)] bg-[var(--brand-cream)] p-3 shadow-sm hover:shadow-md" onClick={() => setSelected(item)}>
              <div className="overflow-hidden rounded-xl aspect-[3/2]">
                <Image src={item.image} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="mt-3">
                <h3 className="text-sm font-semibold text-[var(--brand-text)]">{item.title}</h3>
                <p className="mt-1 text-sm text-[var(--brand-text)]/70">{item.description}</p>
              </div>
            </button>
          </div>
        ))}
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--brand-bg)] to-transparent" />
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="max-w-3xl w-full rounded-xl bg-white p-4 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <Image src={selected.image} alt={selected.title} className="w-full h-auto" />
            <div className="mt-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-zinc-900">{selected.title}</h3>
                <p className="text-sm text-zinc-700">{selected.description}</p>
              </div>
              <button className="rounded-full border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-50" onClick={() => setSelected(null)}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}