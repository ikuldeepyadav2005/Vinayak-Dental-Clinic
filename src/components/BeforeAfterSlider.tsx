"use client";

import React, { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { SmileCase } from "@/data/galleryData";

interface BeforeAfterSliderProps {
  item: SmileCase;
}

export default function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden select-none cursor-ew-resize border border-sky-100 dark:border-slate-800 shadow-lg group"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0 w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.afterImage}
            alt={`${item.title} After`}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-4 right-4 bg-emerald-600/90 text-white font-bold text-xs px-3 py-1 rounded-full shadow backdrop-blur-sm z-10">
            AFTER (Result)
          </span>
        </div>

        {/* Before Image (Foreground clipped by slider width) */}
        <div
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.beforeImage}
            alt={`${item.title} Before`}
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%" }}
          />
          <span className="absolute top-4 left-4 bg-slate-900/90 text-white font-bold text-xs px-3 py-1 rounded-full shadow backdrop-blur-sm z-10">
            BEFORE
          </span>
        </div>

        {/* Slider Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-sky-600 shadow-xl border-2 border-sky-500 flex items-center justify-center font-bold text-xs">
            ↔
          </div>
        </div>

        {/* Hover Hint Overlay */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/70 text-white text-[11px] font-semibold px-3 py-1 rounded-full pointer-events-none backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
          Drag slider left or right to compare
        </div>

      </div>

      {/* Case Details */}
      <div className="px-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-bold text-slate-800 dark:text-white text-base">
            {item.title}
          </h4>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-full">
            {item.duration}
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
          {item.description}
        </p>
      </div>

    </div>
  );
}
