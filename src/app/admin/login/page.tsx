export default function AdminLoginPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-10">
      <h2 className="text-2xl font-semibold text-[var(--brand-text)]">Entrar</h2>
      <form action="/admin/auth" method="post" className="mt-6 space-y-4">
        <label className="block text-sm">
          Senha
          <input name="password" type="password" className="mt-1 w-full rounded-lg border border-[var(--brand-rose-light)] px-3 py-2" />
        </label>
        <button className="rounded-full bg-[var(--brand-rose)] px-6 py-2 text-white hover:bg-[var(--brand-rose-dark)]" type="submit">
          Entrar
        </button>
      </form>
    </section>
  );
}