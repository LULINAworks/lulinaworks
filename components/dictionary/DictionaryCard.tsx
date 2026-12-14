"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCopyToast } from "./CopyToast";
import { SegmentedControl } from "./SegmentedControl";

export type CopyFormat = "plain" | "comma";

type DictionaryCardSample = {
  variant: string;
  label: string;
  image: string;
};

type DictionaryCardItem = {
  id: string;
  category: string;
  categoryLabel: string;
  nameJa: string;
  prompt: string;
  memo: string[];
  samples: DictionaryCardSample[];
};

type DictionaryCardProps = {
  item: DictionaryCardItem;
  copyFormat: CopyFormat;
};

function formatPrompt(prompt: string, copyFormat: CopyFormat) {
  return copyFormat === "comma" ? `${prompt},` : prompt;
}

export function DictionaryCard({ item, copyFormat }: DictionaryCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>(item.samples[0]?.variant ?? "female");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const lightboxTriggerRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const showToast = useCopyToast();

  const selectedSample = useMemo(() => {
    return item.samples.find((sample) => sample.variant === selectedVariant) ?? item.samples[0];
  }, [item.samples, selectedVariant]);

  const sampleOptions = useMemo(() => {
    return item.samples.map((sample) => ({ value: sample.variant, label: sample.label }));
  }, [item.samples]);

  const promptText = formatPrompt(item.prompt, copyFormat);

  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      lightboxTriggerRef.current?.focus();
    };
  }, [isLightboxOpen]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopyState("copied");
      showToast("コピーしました");
    } catch {
      setCopyState("failed");
      showToast("コピーできませんでした", "error");
    }

    window.setTimeout(() => setCopyState("idle"), 1500);
  }

  return (
    <article className="dictionary-card">
      <div className="dictionary-card-head">
        <span className="dictionary-category-tag">{item.categoryLabel}</span>
        <h3>{item.nameJa}</h3>
      </div>

      <div className="dictionary-prompt-row">
        <code>{promptText}</code>
        <button type="button" className="dictionary-copy-button" onClick={handleCopy} aria-label={`${item.prompt}をコピー`}>
          {copyState === "copied" ? "済" : copyState === "failed" ? "失敗" : "コピー"}
        </button>
      </div>

      <div className="dictionary-sample-switch">
        {item.samples.length > 1 ? (
          <SegmentedControl
            label={`${item.nameJa}のサンプル`}
            options={sampleOptions}
            value={selectedSample.variant}
            onChange={setSelectedVariant}
            className="sample-segmented"
          />
        ) : (
          <span className="single-sample-label">サンプル：{selectedSample.label}</span>
        )}
      </div>

      <div className="dictionary-image-frame">
        <button
          type="button"
          ref={lightboxTriggerRef}
          className="dictionary-image-button"
          onClick={() => setIsLightboxOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${item.nameJa}の${selectedSample.label}サンプルを拡大表示（メモ付き）`}
        >
          <img src={selectedSample.image} alt="" loading="lazy" />
          <span className="dictionary-expand-hint" aria-hidden="true">
            拡大＋メモ
          </span>
        </button>
      </div>

      {isLightboxOpen &&
        createPortal(
          <div className="dictionary-lightbox-overlay" onClick={() => setIsLightboxOpen(false)}>
            <figure
              className="dictionary-lightbox-content"
              role="dialog"
              aria-modal="true"
              aria-label={`${item.nameJa}の${selectedSample.label}サンプル拡大表示`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                ref={lightboxCloseRef}
                className="dictionary-lightbox-close"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="拡大表示を閉じる"
              >
                ×
              </button>
              <img
                className="dictionary-lightbox-image"
                src={selectedSample.image}
                alt={`${item.nameJa}の${selectedSample.label}サンプル`}
              />
              <figcaption className="dictionary-lightbox-caption">
                <span className="dictionary-lightbox-title">
                  {item.nameJa}（{selectedSample.label}）
                </span>
                {item.memo.length > 0 ? (
                  <ul className="dictionary-lightbox-memo" aria-label={`${item.nameJa}の使い方メモ`}>
                    {item.memo.map((memo) => (
                      <li key={memo}>{memo}</li>
                    ))}
                  </ul>
                ) : null}
              </figcaption>
            </figure>
          </div>,
          document.body,
        )}
    </article>
  );
}
