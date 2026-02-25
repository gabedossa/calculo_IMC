import type { BmiCategory, BmiComputeResult } from "./types";

export function parsePositiveNumber(input: string): number | null {
  const normalized = input.replace(",", ".").trim();
  if (!normalized) return null;

  const n = Number(normalized);
  if (!Number.isFinite(n) || n <= 0) return null;

  return n;
}

export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function getBmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) {
    return {
      label: "Abaixo do peso",
      range: "< 18,5",
      note: "Considere avaliar alimentação e saúde com um profissional.",
    };
  }
  if (bmi < 25) {
    return {
      label: "Peso normal",
      range: "18,5 – 24,9",
      note: "Ótimo! Mantenha hábitos consistentes.",
    };
  }
  if (bmi < 30) {
    return {
      label: "Sobrepeso",
      range: "25,0 – 29,9",
      note: "Pequenos ajustes no dia a dia já ajudam bastante.",
    };
  }
  if (bmi < 35) {
    return {
      label: "Obesidade Grau I",
      range: "30,0 – 34,9",
      note: "Um plano estruturado com acompanhamento pode ajudar.",
    };
  }
  if (bmi < 40) {
    return {
      label: "Obesidade Grau II",
      range: "35,0 – 39,9",
      note: "Acompanhamento profissional é recomendado.",
    };
  }
  return {
    label: "Obesidade Grau III",
    range: "≥ 40,0",
    note: "Procure suporte médico/multiprofissional para um plano seguro.",
  };
}

export function computeBmi(pesoKgText: string, alturaMText: string): BmiComputeResult {
  const peso = parsePositiveNumber(pesoKgText);
  const altura = parsePositiveNumber(alturaMText);

  if (pesoKgText.length === 0 && alturaMText.length === 0) {
    return { ok: false, error: "" };
  }

  if (peso == null) return { ok: false, error: "Informe um peso válido (kg)." };
  if (altura == null) return { ok: false, error: "Informe uma altura válida (m). Ex: 1,75" };

  if (peso < 20 || peso > 400) return { ok: false, error: "Peso fora do intervalo (20–400 kg)." };
  if (altura < 0.9 || altura > 2.5)
    return { ok: false, error: "Altura fora do intervalo (0,90–2,50 m)." };

  const bmi = round1(peso / (altura * altura));
  return { ok: true, bmi, category: getBmiCategory(bmi) };
}
