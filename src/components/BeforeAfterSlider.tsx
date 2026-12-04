import React, { useState, useRef, useCallback, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  projectTitle: string;
  heightClassName?: string;
  initialPosition?: number;
  stopCardClickPropagation?: boolean;
}

interface PlaceholderLayerProps {
  side: 'BEFORE' | 'AFTER';
  expectedPath: string;
}

function PendingScreenshotPlaceholder({ side, expectedPath }: PlaceholderLayerProps) {
  const isBefore = side === 'BEFORE';
  const publicPath = expectedPath.startsWith('/') ? `public${expectedPath}` : expectedPath;

  return (
    <div
      className={`w-full h-full flex flex-col justify-center pt-8 pb-10 px-4 select-none ${
        isBefore
          ? 'bg-deep-black text-on-deep-black items-start text-left pr-14'
          : 'bg-off-white text-deep-black items-end text-right pl-14'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-md flex items-center justify-center mb-2 border ${
          isBefore
            ? 'bg-charcoal-surface border-border-dark text-warm-yellow'
            : 'bg-pure-white border-border-subtle text-success'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          {isBefore ? 'table_rows' : 'fact_check'}
        </span>
      </div>
      <p className="font-title text-body-sm font-bold tracking-tight">
        {side} Screenshot Pending
      </p>
      <p
        className={`font-body text-label-sm mt-0.5 max-w-[190px] ${
          isBefore ? 'text-muted-text-on-dark' : 'text-muted-text'
        }`}
      >
        Add screenshot at:
      </p>
      <code
        className={`mt-1.5 px-2 py-0.5 rounded font-mono text-[10px] break-all border max-w-[200px] ${
          isBefore
            ? 'bg-charcoal-surface border-border-dark text-warm-yellow'
            : 'bg-pure-white border-border-subtle text-deep-black'
        }`}
      >
        {publicPath}
      </code>
    </div>
  );
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  projectTitle,
  heightClassName = 'h-56 sm:h-64',
  initialPosition = 50,
  stopCardClickPropagation = false,
}) => {
  const [position, setPosition] = useState<number>(initialPosition);
  const [beforeError, setBeforeError] = useState<boolean>(false);
  const [afterError, setAfterError] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setBeforeError(false);
    setAfterError(false);
    setPosition(initialPosition);
  }, [beforeImage, afterImage, initialPosition]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, Math.round(rawPct * 10) / 10));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stopCardClickPropagation) {
      e.stopPropagation();
    }
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPosition(Number(e.target.value));
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (stopCardClickPropagation) {
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`ba-container w-full ${heightClassName} bg-deep-black select-none group`}
    >
      {/* AFTER LAYER (Right / Base layer) */}
      <div className="absolute inset-0 w-full h-full">
        {afterError ? (
          <PendingScreenshotPlaceholder side="AFTER" expectedPath={afterImage} />
        ) : (
          <img
            src={afterImage}
            alt={afterAlt}
            loading="lazy"
            onError={() => setAfterError(true)}
            className="w-full h-full object-cover object-left-top pointer-events-none"
          />
        )}
      </div>

      {/* BEFORE LAYER (Left / Clipped overlay layer) */}
      <div
        className="ba-before-layer"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {beforeError ? (
          <PendingScreenshotPlaceholder side="BEFORE" expectedPath={beforeImage} />
        ) : (
          <img
            src={beforeImage}
            alt={beforeAlt}
            loading="lazy"
            onError={() => setBeforeError(true)}
            className="w-full h-full object-cover object-left-top pointer-events-none"
          />
        )}
      </div>

      {/* Corner BEFORE & AFTER Labels */}
      <span className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-deep-black/90 border border-border-dark text-on-deep-black font-label text-label-sm tracking-wide">
        BEFORE
      </span>
      <span className="pointer-events-none absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-success/95 text-on-success font-label text-label-sm tracking-wide shadow-sm">
        AFTER
      </span>

      {/* Visible Divider Line & Drag Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-10 flex items-center"
        style={{ left: `${position}%` }}
      >
        <div className="w-[2px] h-full bg-warm-yellow shadow-[0_0_8px_rgba(23,23,23,0.45)] -translate-x-1/2" />
        <div
          className={`absolute left-0 -translate-x-1/2 w-10 h-10 rounded-full bg-warm-yellow text-on-warm-yellow border-2 border-pure-white shadow-lg flex items-center justify-center transition-transform duration-state-change ${
            isDragging ? 'scale-110' : 'group-hover:scale-105'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">
            compare_arrows
          </span>
        </div>
      </div>

      {/* Keyboard-Accessible Range Slider Overlay */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(position)}
        onChange={handleRangeChange}
        onClick={(e) => {
          if (stopCardClickPropagation) e.stopPropagation();
        }}
        onPointerDown={(e) => {
          if (stopCardClickPropagation) e.stopPropagation();
        }}
        aria-label={`Before and after comparison slider for ${projectTitle}`}
        aria-valuetext={`${Math.round(position)}% before image visible`}
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize m-0"
      />
    </div>
  );
};
