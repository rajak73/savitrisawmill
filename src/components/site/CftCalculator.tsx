import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site-data";

const FIELDS = [
  { key: "length", label: "Length (ft)" },
  { key: "width", label: "Width (in)" },
  { key: "thickness", label: "Thickness (in)" },
  { key: "pieces", label: "Pieces" },
] as const;
type Size = Record<(typeof FIELDS)[number]["key"], string>;

const CUBIC_FT_TO_M3 = 0.0283168;

/** Timber volume in cubic feet (CFT), the way the trade quotes it: L(ft) × W(in) × T(in) / 144. */
export function CftCalculator() {
  const [size, setSize] = useState<Size>({ length: "", width: "", thickness: "", pieces: "1" });
  const values = FIELDS.map(({ key }) => Number(size[key]));
  const [length, width, thickness, pieces] = values;
  const ready = values.every((n) => n > 0);
  const cft = (length * width * thickness * pieces) / 144;

  return (
    <div className="bg-card border border-border p-8 md:p-12">
      <div className="eyebrow">Volume Calculator</div>
      <h2 className="display-md mt-4">How much timber is that?</h2>
      <p className="mt-3 text-muted-foreground">
        Enter your section size to get the volume in CFT, then send it to us for a price.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
        {FIELDS.map(({ key, label }) => (
          <label key={key} className="block">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground font-semibold">
              {label}
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={size[key]}
              onChange={(e) => setSize({ ...size, [key]: e.target.value })}
              className="input mt-2"
            />
          </label>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p aria-live="polite" className="font-display text-3xl">
          {ready ? `${cft.toFixed(2)} CFT` : "— CFT"}
          {ready && (
            <span className="ml-3 text-base text-muted-foreground">
              ≈ {(cft * CUBIC_FT_TO_M3).toFixed(3)} m³
            </span>
          )}
        </p>
        {ready && (
          <a
            href={whatsappHref(
              `Hi Savitri Saw Mill, please quote for ${pieces} pcs of ${length} ft × ${width}" × ${thickness}" (${cft.toFixed(2)} CFT).`,
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" /> Get a price on WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
