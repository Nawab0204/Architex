import React, { useState, useRef, useEffect } from 'react';
import { TechnicalDrawing } from '../types';
import {
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Download,
} from 'lucide-react';

interface ProjectDrawingsViewerProps {
  drawings: TechnicalDrawing[];
  projectTitle: string;
}

export function ProjectDrawingsViewer({ drawings, projectTitle }: ProjectDrawingsViewerProps) {
  const [activeDrawingIndex, setActiveDrawingIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const panStartRef = useRef({ x: 0, y: 0 });
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveDrawingIndex(0);
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, [drawings]);

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handlePrev = () => {
    setActiveDrawingIndex((prev) => (prev - 1 + drawings.length) % drawings.length);
    handleResetZoom();
  };

  const handleNext = () => {
    setActiveDrawingIndex((prev) => (prev + 1) % drawings.length);
    handleResetZoom();
  };

  useEffect(() => {
    if (!isFullscreen) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        handleResetZoom();
      } else if (e.key === '+' || e.key === '=') {
        setZoomLevel((z) => Math.min(z + 0.25, 4));
      } else if (e.key === '-') {
        setZoomLevel((z) => Math.max(z - 0.25, 0.75));
      } else if (e.key === '0') {
        handleResetZoom();
      } else if (e.key === 'ArrowLeft') {
        setActiveDrawingIndex((prev) => (prev - 1 + drawings.length) % drawings.length);
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
      } else if (e.key === 'ArrowRight') {
        setActiveDrawingIndex((prev) => (prev + 1) % drawings.length);
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      returnFocusRef.current?.focus?.();
    };
  }, [isFullscreen, drawings.length]);

  if (!drawings || drawings.length === 0) return null;

  const currentDrawing = drawings[activeDrawingIndex] || drawings[0];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    panStartRef.current = { ...panPosition };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanPosition({
      x: panStartRef.current.x + (e.clientX - dragStartRef.current.x),
      y: panStartRef.current.y + (e.clientY - dragStartRef.current.y),
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div id="technical-drawings-viewer" className="space-y-6">
      {drawings.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#dcd8cc] pb-3"
          role="tablist"
          aria-label="Project drawings"
        >
          {drawings.map((drawing, idx) => {
            const isActive = idx === activeDrawingIndex;
            return (
              <button
                key={drawing.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveDrawingIndex(idx);
                  handleResetZoom();
                }}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                  isActive
                    ? 'bg-[#1a1a1a] text-[#f4f1ea] border-[#1a1a1a]'
                    : 'bg-white text-[#5c5850] border-[#dcd8cc] hover:border-[#1a1a1a] hover:text-[#1a1a1a]'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5">{drawing.drawingNumber}</span>
                <span>{drawing.type}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="bg-white border border-[#dcd8cc] p-5 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#e5e2d9]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#736e65]">
              <span className="font-mono tabular-nums">{currentDrawing.drawingNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{currentDrawing.type}</span>
              {currentDrawing.scale && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Scale {currentDrawing.scale}</span>
                </>
              )}
            </div>
            <h3 className="font-serif text-2xl font-normal text-[#1a1a1a]">
              {currentDrawing.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {currentDrawing.downloadUrl && (
              <a
                href={currentDrawing.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#dcd8cc] hover:border-[#1a1a1a] text-[#1a1a1a] text-xs font-medium whitespace-nowrap transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#1a1a1a] hover:bg-[#333333] text-[#f4f1ea] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspect</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsFullscreen(true)}
          className="relative w-full bg-white border border-[#e5e2d9] overflow-hidden cursor-zoom-in aspect-[16/10] flex items-center justify-center p-2 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
          aria-label={`Inspect ${currentDrawing.title} full screen`}
        >
          <img
            src={currentDrawing.image}
            alt={`${currentDrawing.type}: ${currentDrawing.title}`}
            className="w-full h-full object-contain object-center"
            loading="lazy"
          />
        </button>

        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[65ch]">
          {currentDrawing.description}
        </p>
      </div>

      {isFullscreen && (
        <div
          id="drawing-fullscreen-modal"
          className="fixed inset-0 z-50 bg-[#141413]/95 flex flex-col select-none"
          role="dialog"
          aria-modal="true"
          aria-label={currentDrawing.title}
        >
          <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/15 text-white">
            <div className="min-w-0">
              <p className="text-xs text-white/65 truncate">
                {projectTitle} · {currentDrawing.drawingNumber}
              </p>
              <h3 className="font-serif text-lg sm:text-xl font-normal truncate">
                {currentDrawing.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center border border-white/20">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(z - 0.25, 0.75))}
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2.5 text-xs font-mono tabular-nums text-white/90">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(z + 0.25, 4))}
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetZoom}
                className="p-2 border border-white/20 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Reset zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {currentDrawing.downloadUrl && (
                <a
                  href={currentDrawing.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 border border-white/20 text-xs text-white/90 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </a>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setIsFullscreen(false);
                  handleResetZoom();
                }}
                className="p-2 bg-white/10 hover:bg-[#D01020] text-white transition-colors cursor-pointer"
                aria-label="Close drawing viewer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className={`flex-1 overflow-hidden relative flex items-center justify-center p-4 sm:p-8 ${
              zoomLevel > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
            }`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div
              style={{
                transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
              className="transition-transform duration-75 bg-white p-2 sm:p-3"
            >
              <img
                src={currentDrawing.image}
                alt={currentDrawing.title}
                draggable={false}
                className="max-h-[80vh] max-w-[90vw] object-contain pointer-events-none"
              />
            </div>
          </div>

          {drawings.length > 1 && (
            <div className="px-5 sm:px-6 py-3 border-t border-white/15 flex items-center justify-between text-xs text-white/75">
              <span className="font-mono tabular-nums">
                {activeDrawingIndex + 1} / {drawings.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
