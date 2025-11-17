"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import tapeteR1 from "@/app/galeria/tapete r1.jpg";
import tapetesRosas from "@/app/galeria/tapetes rosas.jpg";
import sousplatVermelho from "@/app/galeria/sousplat vermelho.jpg";

type Item = {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: any;
};

const categories = ["tapete", "sousplat"] as const;

export default function GalleryGrid() {
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Item | null>(null);
  const base: Item[] = [
    { id: "tapete-r1", title: "Tapete R1", description: "Detalhe artesanal", category: "tapete", tags: ["decor"], image: tapeteR1 },
    { id: "tapetes-rosas", title: "Tapetes Rosas", description: "Conjunto decorativo", category: "tapete", tags: ["decor"], image: tapetesRosas },
    { id: "sousplat-vermelho", title: "Sousplat Vermelho", description: "Mesa posta", category: "sousplat", tags: ["mesa"], image: sousplatVermelho }
  ];
  const items: Item[] = Array.from({ length: 12 }, (_, i) => base[i % base.length]).map((b, i) => ({ ...b, id: `${b.id}-${i}` }));

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.category === filter);
  }, [items, filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          className={`rounded-full px-4 py-2 text-sm ${filter === "all" ? "bg-pink-700 text-white" : "border border-pink-700 text-pink-700 hover:bg-pink-50"}`}
          onClick={() => setFilter("all")}
        >
          Todas
        </button>
        {categories.map((c) => (
          <button
            key={c}
            className={`rounded-full px-4 py-2 text-sm ${filter === c ? "bg-pink-700 text-white" : "border border-pink-700 text-pink-700 hover:bg-pink-50"}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button key={item.id} className="text-left rounded-2xl border border-[var(--brand-rose-light)] bg-[var(--brand-cream)] p-3 shadow-sm hover:shadow-md" onClick={() => setSelected(item)}>
            <div className="overflow-hidden rounded-xl aspect-[3/2]">
              <Image src={item.image} alt={item.title} className="h-full w-full object-cover" />
            </div>
            <div className="mt-3">
              <h3 className="text-sm font-semibold text-[var(--brand-text)]">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--brand-text)]/70">{item.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-[var(--brand-cream)] px-2 py-1 text-xs text-[var(--brand-rose)]">
                  {item.category}
                </span>
                {item.tags.map((t) => (
                  <span key={t} className="rounded-full bg-[var(--brand-cream)] px-2 py-1 text-xs text-[var(--brand-text)]/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div className="max-w-3xl w-full rounded-xl bg-white p-4 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <Image src={selected.image} alt={selected.title} width={1200} height={800} className="w-full h-auto" />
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