"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type ToastVariant = "success" | "error";

type ToastState = {
  id: number;
  message: string;
  variant: ToastVariant;
} | null;

const CopyToastContext = createContext<((message: string, variant?: ToastVariant) => void) | null>(null);

/**
 * コピー結果などを画面下部に小さく知らせるトースト。
 * layout で全体を包んでいるので、辞書以外のコピーボタンからも
 * useCopyToast() で同じ通知を使える。
 */
export function CopyToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, variant: ToastVariant = "success") => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setToast({ id: Date.now(), message, variant });
    timerRef.current = window.setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <CopyToastContext.Provider value={showToast}>
      {children}
      <div className="copy-toast-region" aria-live="polite" role="status">
        {toast ? (
          <p key={toast.id} className={`copy-toast copy-toast-${toast.variant}`}>
            <span className="copy-toast-icon" aria-hidden="true">
              {toast.variant === "success" ? "✓" : "!"}
            </span>
            {toast.message}
          </p>
        ) : null}
      </div>
    </CopyToastContext.Provider>
  );
}

export function useCopyToast() {
  const showToast = useContext(CopyToastContext);
  if (!showToast) {
    throw new Error("useCopyToast must be used within CopyToastProvider");
  }
  return showToast;
}
