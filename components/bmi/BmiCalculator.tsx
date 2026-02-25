"use client";

import React, { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { BmiForm } from "@/components/bmi/BmiForm";
import { BmiResult } from "@/components/bmi/BmiResult";
import { BmiHint } from "@/components/bmi/BmiHint";
import { computeBmi } from "@/lib/bmi/bmi";

export function BmiCalculator() {
  const [pesoKg, setPesoKg] = useState("");
  const [alturaM, setAlturaM] = useState("");

  const result = useMemo(() => computeBmi(pesoKg, alturaM), [pesoKg, alturaM]);

  function reset() {
    setPesoKg("");
    setAlturaM("");
  }

  return (
    <Card>
      <BmiForm
        pesoKg={pesoKg}
        alturaM={alturaM}
        onChangePesoKg={setPesoKg}
        onChangeAlturaM={setAlturaM}
        onReset={reset}
      />

      <div className="mt-6">
        {result.ok ? (
          <BmiResult bmi={result.bmi} category={result.category} />
        ) : result.error ? (
          <div className="rounded-xl border border-red-900/60 bg-red-950/40 p-4 text-red-200">
            {result.error}
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 text-zinc-400">
            Preencha os campos para ver o resultado.
          </div>
        )}
      </div>

      <BmiHint />
    </Card>
  );
}
