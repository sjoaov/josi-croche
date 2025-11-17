import Image from "next/image";
import heroLogo from "@/app/imagens/logo sem fundo HERO.png";

export const metadata = {
  title: "Sobre | Josi Crochê",
};

export default function SobrePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h2 className="text-2xl font-semibold text-[var(--brand-text)]">Sobre mim</h2>
      <div className="mt-6 flex items-start gap-6">
        <div className="size-[160px] sm:size-[180px] shrink-0 overflow-hidden">
          <Image src={heroLogo} alt="Josileide" className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4 text-[var(--brand-text)]/80">
          <p>
            Olá! Sou <span className="text-[var(--brand-text)] font-semibold">Josileide</span>, artesã apaixonada por crochê. Cada peça é feita à mão com carinho, atenção aos detalhes e materiais de qualidade.
          </p>
          <p>
            Meu trabalho é focado exclusivamente em crochê, criando peças que valorizam o ambiente e refletem o gosto de cada cliente.
          </p>
        </div>
      </div>
      <div className="mt-10">
        <h3 className="text-xl font-semibold text-[var(--brand-text)]">Produtos</h3>
        <div className="mt-3 space-y-3 text-[var(--brand-text)]/80">
          <p>
            Produzo <span className="font-medium">tapetes</span> e <span className="font-medium">sousplats</span> personalizados, com escolha de cores, tamanhos e estilos. As peças são pensadas para serem duráveis e trazerem aconchego ao seu espaço.
          </p>
        </div>
      </div>
      <div className="mt-10">
        <h3 className="text-xl font-semibold text-[var(--brand-text)]">Cuidados</h3>
        <div className="mt-3 space-y-2 text-[var(--brand-text)]/80">
          <p>Lave à mão com sabão neutro.</p>
          <p>Seque à sombra, em superfície plana.</p>
          <p>Guarde em local arejado, longe de umidade excessiva.</p>
        </div>
      </div>
    </section>
  );
}