"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SequenceAsset, getSequenceFramePath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSequenceCanvasProps {
  sequence: SequenceAsset;
  triggerRef: React.RefObject<HTMLElement | null>;
  className?: string;
  overlayClassName?: string;
  start?: string;
  end?: string;
  pin?: boolean;
  priorityFirstFrame?: boolean;
  objectFit?: "cover" | "contain";
}

function drawImageFitted(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  fit: "cover" | "contain"
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  const useWidthFit =
    fit === "cover" ? canvasRatio > imgRatio : canvasRatio < imgRatio;

  if (useWidthFit) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export default function ScrollSequenceCanvas({
  sequence,
  triggerRef,
  className = "",
  overlayClassName = "",
  start = "top top",
  end = "bottom bottom",
  pin = false,
  priorityFirstFrame = false,
  objectFit = "cover",
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [useStaticFallback, setUseStaticFallback] = useState(false);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const saveData =
      typeof navigator !== "undefined" &&
      "connection" in navigator &&
      Boolean(
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData
      );

    if (prefersReducedMotion || saveData) {
      setUseStaticFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    const triggerEl = triggerRef.current;
    if (!canvas || !triggerEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setUseStaticFallback(true);
      return;
    }

    let isCancelled = false;
    const total = sequence.frameCount;
    const frames: (HTMLImageElement | null)[] = new Array(total).fill(null);
    const state = { frame: 0 };
    let targetFrame = 0;
    let animationFrame = 0;
    let lastRenderedIndex = -1;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      renderFrame(Math.round(state.frame), true);
    };

    const findNearestLoaded = (targetIndex: number): HTMLImageElement | null => {
      if (frames[targetIndex]) return frames[targetIndex];
      for (let offset = 1; offset < total; offset++) {
        if (targetIndex - offset >= 0 && frames[targetIndex - offset]) {
          return frames[targetIndex - offset];
        }
        if (targetIndex + offset < total && frames[targetIndex + offset]) {
          return frames[targetIndex + offset];
        }
      }
      return null;
    };

    const renderFrame = (index: number, force = false) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      if (!force && clamped === lastRenderedIndex && frames[clamped]) return;
      const img = findNearestLoaded(clamped);
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageFitted(ctx, img, canvas.width, canvas.height, objectFit);
        lastRenderedIndex = clamped;
      }
    };

    const loadFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (isCancelled || frames[idx]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = getSequenceFramePath(sequence, idx + 1);
        img.onload = () => {
          if (!isCancelled) {
          frames[idx] = img;
            if (idx === 0) {
              setFirstFrameReady(true);
              renderFrame(0, true);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    // Progressive loading begins at the poster frame, then works through the sequence in order.
    const loadProgressively = async () => {
      await loadFrame(0);
      if (isCancelled) return;

      const ordered = Array.from({ length: total - 1 }, (_, i) => i + 1);
      const batchSize = 6;
      let loadedCount = 1;

      for (let i = 0; i < ordered.length; i += batchSize) {
        if (isCancelled) return;
        const batch = ordered.slice(i, i + batchSize);
        await Promise.all(batch.map((idx) => loadFrame(idx)));
        loadedCount += batch.length;
        if (!isCancelled) {
          setLoadProgress(Math.round((loadedCount / total) * 100));
          // Re-render current frame in case a closer frame just arrived
          renderFrame(Math.round(state.frame), true);
        }
      }
    };

    resizeCanvas();
    loadProgressively();

    const tick = () => {
      state.frame += (targetFrame - state.frame) * 0.35;
      if (Math.abs(targetFrame - state.frame) < 0.08) state.frame = targetFrame;
      renderFrame(Math.round(state.frame));
      animationFrame = window.requestAnimationFrame(tick);
    };
    animationFrame = window.requestAnimationFrame(tick);

    const gsapCtx = gsap.context(() => {
      gsap.to(state, {
        frame: total - 1,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start,
          end,
          scrub: 0.5,
          pin,
          anticipatePin: pin ? 1 : 0,
          onUpdate: (self) => { targetFrame = self.progress * (total - 1); },
        },
      });
    }, triggerEl);

    window.addEventListener("resize", resizeCanvas);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      gsapCtx.revert();
    };
  }, [sequence, triggerRef, start, end, pin, objectFit]);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {/* Poster / Mobile / Reduced-motion fallback */}
      <Image
        src={sequence.mobileFallback}
        alt={sequence.alt}
        fill
        priority={priorityFirstFrame}
        sizes="100vw"
        className={`${
          objectFit === "contain" ? "object-contain" : "object-cover"
        } transition-opacity duration-500 ${
          !useStaticFallback && firstFrameReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Desktop scroll-scrubbed canvas */}
      {!useStaticFallback && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            firstFrameReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Subtle loading indicator while initial frames buffer */}
      {!useStaticFallback && !firstFrameReady && (
        <div
          aria-live="polite"
          className="absolute bottom-6 right-6 z-20 rounded-full bg-[#102B1A]/75 px-3.5 py-1.5 text-xs font-medium text-[#B9E62B] backdrop-blur-sm"
        >
          Loading experience{loadProgress > 0 ? ` ${loadProgress}%` : "..."}
        </div>
      )}

      {overlayClassName && (
        <div aria-hidden="true" className={`absolute inset-0 ${overlayClassName}`} />
      )}
    </div>
  );
}
