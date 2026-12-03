import { UPI_APPS } from "@/lib/kitchen/upi";
import { cn } from "@/lib/utils";

export function UpiProviderOptions({
  name,
  value,
  onChange,
  disabled = false,
}: {
  name: string;
  value: string | null;
  onChange: (provider: string) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset className="space-y-2" disabled={disabled}>
      <legend className="mb-2 text-sm font-medium">Choose a UPI app</legend>
      <div className="grid grid-cols-2 gap-2">
        {UPI_APPS.map((app) => {
          const selected = value === app.id;
          return (
            <label
              key={app.id}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors",
                selected
                  ? "border-primary bg-primary/8 text-fg"
                  : "border-border bg-bg/50 text-muted hover:bg-fg/5",
                disabled && "cursor-not-allowed opacity-60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={app.id}
                checked={selected}
                onChange={() => onChange(app.id)}
                className="size-4 shrink-0 accent-primary"
              />
              <img src={app.icon} alt="" aria-hidden="true" className="size-6 shrink-0 object-contain" />
              <span className="truncate font-medium">{app.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
