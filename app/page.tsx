import { BmiCalculator } from "@/components/bmi/BmiCalculator";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Calculadora de IMC</h1>
        <p className="mt-2 text-zinc-300">Informe peso e altura para calcular seu IMC.</p>
      </header>

      <BmiCalculator />

      <footer className="mt-8 text-xs text-zinc-500">
        Next.js + React + TypeScript + Tailwind
      </footer>
    </main>
  );
}
