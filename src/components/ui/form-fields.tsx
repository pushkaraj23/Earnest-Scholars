import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { uiTokens } from "@/components/ui/tokens";

const field =
  "w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy-950 ring-1 ring-navy-950/10 placeholder:text-navy-950/35 outline-none transition focus:ring-4 focus:ring-royal-500/18 disabled:opacity-50";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
  className?: string;
};

function FieldShell({
  label,
  hint,
  error,
  id,
  children,
  className,
}: FieldProps & { children: React.ReactNode }) {
  return (
    <div className={cn("block", className)}>
      <label htmlFor={id} className={cn(uiTokens.label, "block")}>
        {label}
        {error ? (
          <span className="ml-1 font-semibold normal-case tracking-normal text-accent-600">
            {" "}
            — {error}
          </span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error ? (
        <p className="mt-1.5 text-xs font-medium text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const FormInput = forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input"> & FieldProps
>(function FormInput({ label, hint, error, id, className, ...props }, ref) {
  const cid = id ?? props.name;
  return (
    <FieldShell label={label} hint={hint} error={error} id={cid} className={className}>
      <input
        ref={ref}
        id={cid}
        aria-invalid={Boolean(error)}
        className={cn(field, error && "ring-accent-500/40")}
        {...props}
      />
    </FieldShell>
  );
});

export const FormTextarea = forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea"> & FieldProps
>(function FormTextarea({ label, hint, error, id, className, ...props }, ref) {
  const cid = id ?? props.name;
  return (
    <FieldShell label={label} hint={hint} error={error} id={cid} className={className}>
      <textarea
        ref={ref}
        id={cid}
        aria-invalid={Boolean(error)}
        className={cn(field, "min-h-[120px] resize-y", error && "ring-accent-500/40")}
        {...props}
      />
    </FieldShell>
  );
});

export const FormSelect = forwardRef<
  HTMLSelectElement,
  React.ComponentProps<"select"> & FieldProps
>(function FormSelect({ label, hint, error, id, className, children, ...props }, ref) {
  const cid = id ?? props.name;
  return (
    <FieldShell label={label} hint={hint} error={error} id={cid} className={className}>
      <select
        ref={ref}
        id={cid}
        aria-invalid={Boolean(error)}
        className={cn(field, error && "ring-accent-500/40")}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
});
