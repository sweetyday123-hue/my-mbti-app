interface OptionButtonProps {
  label: string;
  text: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function OptionButton({ label, text, onClick, disabled }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="group flex w-full items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-indigo-400 hover:shadow-xl active:scale-100 disabled:pointer-events-none disabled:opacity-50"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
        {label}
      </span>
      <span className="text-[15px] leading-relaxed text-slate-700">{text}</span>
    </button>
  );
}
