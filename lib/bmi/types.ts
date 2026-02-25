export type BmiCategory = {
  label: string;
  range: string;
  note: string;
};

export type BmiComputeResult =
  | { ok: true; bmi: number; category: BmiCategory }
  | { ok: false; error: string };
