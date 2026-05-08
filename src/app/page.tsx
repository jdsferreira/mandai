export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
        <h1 className="text-7xl font-bold tracking-tight text-mandai-primary">
          Mandaí
        </h1>
        <p className="text-base text-neutral-500">
          O delivery em construção 🚧
        </p>

        <section className="w-full rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ring-black/5">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-mandai-text">
            Próximas paradas:
          </h2>
          <ul className="space-y-2 text-sm text-mandai-text">
            <li className="flex gap-2">
              <span className="text-mandai-secondary">•</span>
              Listagem de restaurantes
            </li>
            <li className="flex gap-2">
              <span className="text-mandai-secondary">•</span>
              Carrinho de compras
            </li>
            <li className="flex gap-2">
              <span className="text-mandai-secondary">•</span>
              Checkout e acompanhamento
            </li>
          </ul>
        </section>
      </div>

      <footer className="mt-12 text-xs text-neutral-400">
        Construído por Jefferson Ferreira
      </footer>
    </main>
  );
}
