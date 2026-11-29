import { getBarcodePattern } from "../model/voucher";

export function Barcode({ code, label }: { code: string; label: string }) {
  const bars = getBarcodePattern(code);

  return (
    <div role="img" aria-label={label} className="flex h-12 items-stretch gap-[2px] overflow-hidden">
      {bars.map((width, index) => (
        <span key={index} className={index % 2 === 0 ? "shrink-0 bg-[var(--night)]" : "shrink-0 bg-transparent"} style={{ width }} />
      ))}
    </div>
  );
}
