import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Eye } from 'lucide-react';
import { withBase } from '../utils/paths';

/**
 * SeeThisView Component
 *
 * Implements the isolated "See This View" fullscreen background-only feature:
 * - Subtle glass button placed consistently in the top-right utility area.
 * - Clicking displays ONLY the active section's true background image in fullscreen.
 * - Hides all foreground cards, text, buttons, player controls, overlays, and glass elements.
 * - Preserves aspect ratio with clean cover fit and no stretching.
 * - Exits immediately upon clicking/tapping anywhere or pressing Escape.
 * - Completely isolated: never resets countdowns, never stops/restarts music, never changes scroll/navigation.
 */
export default function SeeThisView({
  backgroundImage,
  alt = 'Fullscreen background view',
}) {
  const [isActive, setIsActive] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);

  const resolvedSrc = withBase(backgroundImage);

  useEffect(() => {
    setHasImageError(false);
  }, [resolvedSrc, isActive]);

  const handleOpen = useCallback((e) => {
    e.stopPropagation();
    setIsActive(true);
  }, []);

  const handleClose = useCallback((e) => {
    e?.stopPropagation?.();
    setIsActive(false);
  }, []);

  // Capture-phase keyboard listener when active so Escape/arrows only control See This View
  // and never mutate underlying page state (e.g. Q&A message cards or gallery photo index).
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        setIsActive(false);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isActive]);

  const fullscreenOverlay = isActive && resolvedSrc ? (
    <div
      className="see-this-view-fullscreen-layer"
      onClick={handleClose}
      role="button"
      tabIndex={0}
      aria-label="Click or press Escape to exit fullscreen background view"
      title="Click anywhere or press Esc to exit"
    >
      {!hasImageError && (
        <img
          src={resolvedSrc}
          alt={alt}
          className="see-this-view-fullscreen-img"
          draggable={false}
          onError={() => setHasImageError(true)}
        />
      )}
      <div className="see-this-view-exit-hint" aria-hidden="true">
        Click anywhere or press Esc to exit
      </div>
    </div>
  ) : null;

  return (
    <>
      <div className="see-this-view-container">
        <button
          type="button"
          onClick={handleOpen}
          className="see-this-view-btn"
          aria-label="See This View: Fullscreen background view"
          title="See This View: View background in fullscreen"
        >
          <Eye size={14} className="see-this-view-icon" />
          <span>See This View</span>
        </button>
      </div>

      {fullscreenOverlay && typeof document !== 'undefined'
        ? createPortal(fullscreenOverlay, document.body)
        : fullscreenOverlay}
    </>
  );
}
