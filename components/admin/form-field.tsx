export function FormField({
  label,
  errors,
  children,
}: {
  label: string;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      {label}
      {children}
      {errors?.[0] && <span className="text-xs text-red-600">{errors[0]}</span>}
    </label>
  );
}

export const fieldInputClass =
  "rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-brand-green";
