import React from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

type Props = {
  pesoKg: string;
  alturaM: string;
  onChangePesoKg: (v: string) => void;
  onChangeAlturaM: (v: string) => void;
  onReset: () => void;
};

export function BmiForm({ pesoKg, alturaM, onChangePesoKg, onChangeAlturaM, onReset }: Props) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Peso (kg)"
          value={pesoKg}
          onChange={onChangePesoKg}
          placeholder="Ex: 82,5"
          inputMode="decimal"
        />
        <Input
          label="Altura (m)"
          value={alturaM}
          onChange={onChangeAlturaM}
          placeholder="Ex: 1,75"
          inputMode="decimal"
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="ghost" onClick={onReset}>
          Limpar
        </Button>

        <div className="text-sm text-zinc-400">
          Aceita <span className="text-zinc-200">vírgula</span> ou{" "}
          <span className="text-zinc-200">ponto</span>.
        </div>
      </div>
    </>
  );
}
