"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { swipeStep } from "@/lib/photo-display";
import styles from "./ImageViewer.module.css";

type ImageViewerProps = {
  src: string;
  alt: string;
  onClose: () => void;
  children?: React.ReactNode;
  className?: string;
  onStep?: (step: number) => void;
};

/** Mount to open; unmount to close. The caller retains its own selection/drafts. */
export default function ImageViewer({ src, alt, onClose, children, className, onStep }: ImageViewerProps) {
  const touch = useRef<{ x: number; y: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [failedSrc, setFailedSrc] = useState<string>();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    const previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={[styles.dialog, className].filter(Boolean).join(" ")}
      onTouchStart={event => {
        const first = event.touches[0];
        touch.current = onStep && event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={event => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const end = event.changedTouches[0];
        const step = swipeStep(end.clientX - start.x, end.clientY - start.y);
        if (step) onStep?.(step);
      }}
      onKeyDown={(event) => {
        if (!onStep || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      aria-label={alt || "Image viewer"}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <button type="button" className={styles.close} aria-label="Close image viewer" onClick={onClose}>
        <span aria-hidden="true">×</span>
      </button>
      {!src ? (
        <p className={styles.error}>No cover yet</p>
      ) : failedSrc === src ? (
        <p className={styles.error} role="status">Image unavailable. Close the viewer and try refreshing the page.</p>
      ) : (
        <Image className={styles.image} src={src} alt={alt} width={1600} height={1200}
          key={src} unoptimized onError={() => setFailedSrc(src)} />
      )}
      {children}
    </dialog>
  );
}
