import React from "react";
import type { BmiCategory } from "@/lib/bmi/types";

type Props = {
  bmi: number;
  category: BmiCategory;
};

export function BmiResult({ bmi, category }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-zinc-400">Seu IMC</span>
        <span className="text-4xl font-bold">{bmi}</span>
        <span className="mt-2 inline-flex w-fit items-center rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-sm text-zinc-200">
          {category.label} <span className="ml-2 text-zinc-400">({category.range})</span>
        </span>
      </div>

      <p className="mt-4 text-zinc-300">{category.note}</p>

      <div className="mt-5 grid gap-3 rounded-xl bg-zinc-900/50 p-4 text-sm text-zinc-300 sm:grid-cols-2">
        <div>
          <div className="font-semibold text-zinc-100">Fórmula</div>
          <div>IMC = peso / (altura²)</div>
        </div>
        <div>
          <div className="font-semibold text-zinc-100">Observação</div>
          <div>Indicador geral; composição corporal também importa.</div>
        </div>
      </div>
    </div>
  );
}
