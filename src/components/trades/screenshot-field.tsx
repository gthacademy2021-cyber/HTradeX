"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

/**
 * One file input that stays mounted for the life of the form, so the chosen
 * file is always submitted. The visible panel only triggers it.
 */
export function ScreenshotField({ existingUrl }: { existingUrl?: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);

  const shown = previewUrl ?? (removed ? null : existingUrl ?? null);

  function pick(file: File | undefined) {
    if (!file) return;
    setRemoved(false);
    setPreviewUrl(URL.createObjectURL(file));
  }

  function clear() {
    if (inputRef.current) inputRef.current.value = "";
    setPreviewUrl(null);
    setRemoved(true);
  }

  return (
    <div>
      <input
        ref={inputRef}
        id="screenshot"
        name="screenshot"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        onChange={(e) => pick(e.target.files?.[0])}
      />
      <input type="hidden" name="remove_screenshot" value={removed && !previewUrl ? "on" : ""} />

      {shown ? (
        <div className="relative overflow-hidden rounded-[16px] border border-white/[0.06]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shown} alt="Trade screenshot" className="aspect-video w-full object-cover" />
          <div className="absolute inset-x-2 bottom-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="h-8 rounded-[10px] bg-black/60 px-3 text-xs text-text backdrop-blur transition-colors hover:bg-black/80"
            >
              Replace
            </button>
            <button
              type="button"
              aria-label="Remove screenshot"
              onClick={clear}
              className="grid size-8 place-items-center rounded-[10px] bg-black/60 text-text backdrop-blur transition-colors hover:bg-black/80"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-[16px] border border-dashed border-white/10 text-muted transition-colors hover:border-gold/40 hover:text-text"
        >
          <ImagePlus className="size-6" aria-hidden />
          <span className="text-sm">Add a chart screenshot</span>
          <span className="text-xs">PNG, JPG or WebP, up to 5 MB</span>
        </button>
      )}
    </div>
  );
}
