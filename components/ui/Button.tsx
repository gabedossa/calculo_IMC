import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const base =
    "h-11 rounded-xl px-4 font-medium focus:outline-none focus:ring-2 focus:ring-zinc-700";
  const styles =
    variant === "ghost"
      ? "border border-zinc-700 bg-transparent text-zinc-100 hover:bg-zinc-800/50"
      : "bg-zinc-100 text-zinc-950 hover:bg-white";

  return <button className={[base, styles, className ?? ""].join(" ")} {...props} />;
}
