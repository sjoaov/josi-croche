"use client";
import { useEffect, useMemo, useState } from "react";
import baseData from "@/data/gallery.json";

type Item = {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
};

const categories = ["amigurumi", "vestuario", "acessorios"] as const;

export default function AdminPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const ls = window.localStorage.getItem("josi.gallery");
    if (ls) {
      try {
        setItems(JSON.parse(ls));
        return;
      } catch {}
    }
    setItems(baseData as Item[]);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("josi.gallery", JSON.stringify(items));
  }, [items]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return items;
    return items.filter((i) =>
      [i.title, i.description, i.category, i.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [items, search]);

  // acesso protegido por middleware; se chegar aqui, está logado

  function addItem() {
    const id = `item-${Date.now()}`;
    setItems([
      ...items,
      { id, title: "Nova peça", description: "", category: "tapete", tags: [], image: "/gallery/nova.jpg" },
    ]);
  }

  function updateItem(index: number, next: Partial<Item>) {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, ...next } : it)));
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gallery.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importJson(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => {
      try {
        const parsed = JSON.parse(txt);
        setItems(parsed as Item[]);
      } catch {}
    });
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-[var(--brand-text)]">Admin da Galeria</h2>
        <div className="flex items-center gap-2">
          <input
            type="file"
            accept="application/json"
            onChange={importJson}
            className="text-sm"
          />
          <button onClick={exportJson} className="rounded-full border border-[var(--brand-rose)] px-4 py-2 text-sm text-[var(--brand-rose)] hover:bg-[var(--brand-cream)]">
            Exportar JSON
          </button>
          <button onClick={addItem} className="rounded-full bg-[var(--brand-rose)] px-4 py-2 text-sm text-white hover:bg-[var(--brand-rose-dark)]">
            Adicionar peça
          </button>
        </div>
      </div>
      <div className="mt-4">
        <input
          placeholder="Buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2 text-sm"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4">
        {filtered.map((item, index) => (
          <div key={item.id} className="rounded-xl border border-[var(--brand-rose-light)] bg-[var(--brand-cream)] p-4 shadow-sm">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-sm">
                ID
                <input
                  value={item.id}
                  onChange={(e) => updateItem(index, { id: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                />
              </label>
              <label className="text-sm">
                Título
                <input
                  value={item.title}
                  onChange={(e) => updateItem(index, { title: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                />
              </label>
              <label className="text-sm sm:col-span-2">
                Descrição
                <input
                  value={item.description}
                  onChange={(e) => updateItem(index, { description: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                />
              </label>
              <label className="text-sm">
                Categoria
                <select
                  value={item.category}
                  onChange={(e) => updateItem(index, { category: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                >
                  <option value="tapete">tapete</option>
                  <option value="sousplat">sousplat</option>
                </select>
              </label>
              <label className="text-sm">
                Tags (separadas por vírgula)
                <input
                  value={item.tags.join(", ")}
                  onChange={(e) => updateItem(index, { tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                />
              </label>
              <label className="text-sm sm:col-span-2">
                Imagem (ex.: /gallery/urso-01.jpg)
                <input
                  value={item.image}
                  onChange={(e) => updateItem(index, { image: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2"
                />
              </label>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2">
              <button onClick={() => removeItem(index)} className="rounded-full border border-red-600 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                Remover
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-sm text-zinc-600">Nenhum item encontrado.</p>}
      </div>
      <div className="mt-6 rounded-xl border border-[var(--brand-rose-light)] bg-[var(--brand-cream)] p-4 text-sm text-[var(--brand-text)]/80">
        Fluxo sem backend: suba imagens em `public/gallery/` e edite os caminhos aqui; exporte o JSON e substitua `src/data/gallery.json`.
      </div>
    </section>
  );
}