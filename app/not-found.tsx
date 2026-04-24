export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white text-zinc-900 px-6">
      <div className="text-center max-w-xl">
        <h1 className="text-5xl font-semibold mb-4">Página não encontrada</h1>
        <p className="text-zinc-500 text-lg">Parece que tentou aceder a uma rota inválida. Volte para a página inicial.</p>
      </div>
    </main>
  );
}
