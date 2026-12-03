import { useEffect, useState } from "react";
import { QrCode } from "lucide-react";
import { toDataURL } from "qrcode";
import { cn } from "@/lib/utils";

export function UpiQrCode({
  id,
  value,
  alt,
  sizeClass,
  visible,
  locked,
  disabled,
  onToggle,
}: {
  id: string;
  value: string;
  alt: string;
  sizeClass: string;
  visible: boolean;
  locked: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  const [generated, setGenerated] = useState<{ value: string; source: string } | null>(null);
  const [generationError, setGenerationError] = useState<{ value: string; message: string } | null>(
    null,
  );
  const source = generated?.value === value ? generated.source : null;
  const error = generationError?.value === value ? generationError.message : null;

  useEffect(() => {
    let active = true;
    setGenerationError(null);
    void toDataURL(value, { width: 512, margin: 2 })
      .then((dataUrl) => {
        if (active) setGenerated({ value, source: dataUrl });
      })
      .catch((err) => {
        if (active) {
          setGenerationError({
            value,
            message: err instanceof Error ? err.message : "Could not generate the payment QR code",
          });
        }
      });
    return () => {
      active = false;
    };
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        aria-expanded={visible}
        aria-controls={id}
        disabled={disabled}
        onClick={onToggle}
        className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-fg/6 px-4 text-sm font-medium hover:bg-fg/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <QrCode className="size-5 text-primary" aria-hidden="true" />
        {locked ? "QR Code Visible" : visible ? "Hide QR Code" : "Show QR Code"}
      </button>
      {source ? (
        <img
          id={id}
          src={source}
          alt={alt}
          className={cn(
            "rounded-lg bg-white object-contain p-2 transition-[filter] duration-200",
            sizeClass,
            !visible && "blur-md",
          )}
        />
      ) : (
        <div
          id={id}
          className={cn("grid place-items-center rounded-lg bg-white text-sm text-muted", sizeClass)}
          role={error ? "alert" : "status"}
        >
          {error ?? "Preparing QR code…"}
        </div>
      )}
    </div>
  );
}
