import React from "react";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <section
      className={[
        "rounded-2xl bg-zinc-900/60 p-6 shadow-lg ring-1 ring-zinc-800",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </section>
  );
}
