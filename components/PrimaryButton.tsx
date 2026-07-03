import Link from "next/link";
import { ReactNode } from "react";

interface PrimaryButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}

export default function PrimaryButton({ href, children, variant = "solid" }: PrimaryButtonProps) {
  const solidClasses =
    "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50";
  const outlineClasses =
    "border-2 border-indigo-600 text-indigo-600 bg-white hover:bg-indigo-50";

  return (
    <Link
      href={href}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold transition-all duration-200 hover:scale-105 active:scale-95 ${
        variant === "solid" ? solidClasses : outlineClasses
      }`}
    >
      {children}
    </Link>
  );
}
