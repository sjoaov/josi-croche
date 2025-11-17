"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import heroLogo from "@/app/imagens/logo sem fundo.png";

export default function Hero() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const next = Math.max(0.3, 1 - y / 600);
      setOpacity(next);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <div style={{ backgroundColor: `rgba(26, 19, 17, ${opacity})` }}>
        <div className="mx-auto flex max-w-5xl items-center gap-8 px-4 py-16">
          <div className="size-[120px] sm:size-[180px] lg:size-[220px] shrink-0 overflow-hidden">
            <Image src={heroLogo} alt="Josi Crochê" className="h-full w-full object-cover" />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-semibold tracking-tight text-white">Josi Crochê</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              Crochê feito com carinho e delicadeza. Explore a galeria e peça a sua peça personalizada.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="https://wa.me/5511985573620" className="rounded-full bg-[var(--brand-rose)] px-6 py-3 text-white shadow-sm hover:bg-[var(--brand-rose-dark)]">
                Fazer encomenda
              </Link>
              <Link href="/galeria" className="rounded-full border border-white/70 px-6 py-3 text-white hover:bg-white/10">
                Ver galeria
              </Link>
            </div>
          </div>
        </div>
        <div className="h-40 w-full bg-gradient-to-b from-[rgba(26,19,17,var(--tw-gradient-from-opacity))] to-[var(--brand-bg)]" style={{ ['--tw-gradient-from-opacity' as any]: opacity }} />
      </div>
    </div>
  );
}