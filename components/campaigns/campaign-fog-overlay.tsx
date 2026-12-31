'use client';

import { useEffect, useId, useRef, type CSSProperties, type RefObject } from 'react';

const depths = [0.15, 0.35, 0.6];
const mistHeight = 280;
const wispSpacing = 185;
const partingRadius = 150;
const nodeClearance = 32;
const windTileWidth = 640;
const wispHeight = [106, 153, 124, 171, 138];

function approach(value: number, target: number, damping: number, ms: number) {
  const next = target + (value - target) * Math.exp(-ms / damping);
  return Math.abs(next - target) < 0.015 ? target : next;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CampaignFogOverlay({ trackRef, length, verticalWidth, boundary, retreatFrom }: {
  trackRef: RefObject<HTMLDivElement>;
  length: number;
  verticalWidth?: number;
  boundary: number;
  retreatFrom?: number;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const wisps = useRef<(HTMLDivElement | null)[]>([]);
  const id = useId();
  const bleed = Math.ceil(length * 0.62) + 80;
  const wispCount = Math.ceil((length + bleed * 2) / wispSpacing);

  const targetEdge = boundary >= length ? length : boundary + nodeClearance;
  const startingEdge = retreatFrom === undefined ? targetEdge : retreatFrom + nodeClearance;

  useEffect(() => {
    const track = trackRef.current;
    const overlay = overlayRef.current;
    if (!track || !overlay) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let edge = media.matches ? targetEdge : startingEdge;
    let previousScroll: number | undefined;
    let velocity = 0;
    let frame = 0;
    let lastTime = 0;
    let cursor: { x: number; y: number } | null = null;
    let cursorX = 0;
    let cursorY = 0;
    let cursorActive = 0;

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function draw(time: number) {
      frame = 0;
      if (!track || !overlay) return;
      const dt = clamp(lastTime ? time - lastTime : 16.7, 1, 40);
      lastTime = time;
      const rect = verticalWidth || cursor ? track.getBoundingClientRect() : null;
      const scroll = verticalWidth && rect ? clamp(-rect.top - track.clientTop, 0, length) : track.scrollLeft;
      const reduced = media.matches;
      const speed = clamp((scroll - (previousScroll ?? scroll)) / dt, -4, 4);
      previousScroll = scroll;
      velocity = reduced ? 0 : approach(velocity, speed, speed ? 45 : 135, dt);
      edge = reduced ? targetEdge : approach(edge, targetEdge, 145, dt);
      if (Math.abs(edge - targetEdge) < 0.5) edge = targetEdge;
      overlay.style.setProperty('--mist-edge', `${edge}px`);
      overlay.style.visibility = edge >= length ? 'hidden' : '';

      if (cursor && rect) {
        const x = cursor.x - rect.left - track.clientLeft;
        const y = cursor.y - rect.top - track.clientTop;
        // Keep the fog geometry in track coordinates when the trail turns vertical.
        cursorX = verticalWidth ? y : x + scroll;
        cursorY = verticalWidth ? (1 - x / verticalWidth) * mistHeight : y;
      }
      const parting = !reduced && cursor !== null && cursorX >= edge;
      cursorActive = reduced ? 0 : approach(cursorActive, parting ? 1 : 0, parting ? 70 : 135, dt);
      overlay.style.setProperty('--cursor-x', `${cursorX}px`);
      overlay.style.setProperty('--cursor-y', `${cursorY}px`);
      overlay.style.setProperty('--cursor-active', String(cursorActive));

      for (const [index, depth] of depths.entries()) {
        const layer = layers.current[index];
        if (!layer) continue;
        const offset = reduced ? 0 : scroll * depth + velocity * 17 * depth;
        const skew = velocity * 1.7 * depth;
        const stretch = 1 + Math.abs(velocity) * depth * 0.026;
        layer.style.transform = `translate3d(${offset}px,0,0) skewX(${skew}deg) scaleX(${stretch})`;
      }

      const frontOffset = reduced ? 0 : scroll * depths[2] + velocity * 17 * depths[2];
      for (const [index, wisp] of wisps.current.entries()) {
        if (!wisp) continue;
        const x = index * wispSpacing - bleed + wispSpacing / 2 + frontOffset;
        const y = wispHeight[index % wispHeight.length];
        const dx = x - cursorX;
        const dy = y - cursorY;
        const distance = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - distance / (partingRadius * 1.25)) * cursorActive;
        const outward = dx < 0 ? -1 : 1;
        wisp.style.transform = force
          ? `translate3d(${outward * force * 27}px,${clamp(dy / 40, -1, 1) * force * 18}px,0) rotate(${outward * force * 6}deg)`
          : '';
      }

      if (speed || velocity || edge !== targetEdge || cursorActive !== (parting ? 1 : 0)) {
        schedule();
      } else {
        lastTime = 0;
      }
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return;
      if (event.buttons || media.matches) {
        leave();
        return;
      }
      cursor = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function leave() {
      cursor = null;
      schedule();
    }

    function leavePointer(event: PointerEvent) {
      if (event.pointerType !== 'touch') leave();
    }

    function touch(event: TouchEvent) {
      if (media.matches || event.touches.length !== 1) { leave(); return; }
      const finger = event.touches[0];
      cursor = { x: finger.clientX, y: finger.clientY };
      schedule();
    }

    const scrollTarget = verticalWidth ? window : track;
    scrollTarget.addEventListener('scroll', schedule, { passive: true });
    track.addEventListener('pointermove', move, { passive: true });
    track.addEventListener('pointerleave', leavePointer, { passive: true });
    track.addEventListener('pointercancel', leavePointer, { passive: true });
    track.addEventListener('pointerdown', leavePointer, { passive: true });
    track.addEventListener('touchstart', touch, { passive: true });
    track.addEventListener('touchmove', touch, { passive: true });
    track.addEventListener('touchend', leave, { passive: true });
    track.addEventListener('touchcancel', leave, { passive: true });
    media.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      scrollTarget.removeEventListener('scroll', schedule);
      track.removeEventListener('pointermove', move);
      track.removeEventListener('pointerleave', leavePointer);
      track.removeEventListener('pointercancel', leavePointer);
      track.removeEventListener('pointerdown', leavePointer);
      track.removeEventListener('touchstart', touch);
      track.removeEventListener('touchmove', touch);
      track.removeEventListener('touchend', leave);
      track.removeEventListener('touchcancel', leave);
      media.removeEventListener('change', schedule);
    };
  }, [bleed, startingEdge, targetEdge, trackRef, length, verticalWidth]);

  const orientationStyle = verticalWidth ? {
    width: length, height: mistHeight, right: 'auto', bottom: 'auto', transformOrigin: 'top left',
    transform: `translateX(${verticalWidth}px) rotate(90deg) scaleY(${verticalWidth / mistHeight})`,
  } : undefined;
  return <div ref={overlayRef} aria-hidden="true" className="campaign-mist"
    style={{ ...orientationStyle, '--mist-edge': `${startingEdge}px`, '--mist-settled-edge': `${targetEdge}px` } as CSSProperties}>
    <div className="campaign-mist-base">
      <div className="campaign-mist-cover" />
      <svg className="campaign-mist-wind campaign-mist-wind-bank" width={length + windTileWidth} height={mistHeight}>
        <defs>
          <radialGradient id={`${id}-wind-glow`}>
            <stop stopColor="var(--mist-crest)" />
            <stop offset=".58" stopColor="var(--mist-crest)" stopOpacity=".68" />
            <stop offset="1" stopColor="var(--mist-crest)" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${id}-wind-bank`} width={windTileWidth} height={mistHeight} patternUnits="userSpaceOnUse">
            <ellipse cx="186" cy="84" rx="174" ry="76" fill={`url(#${id}-wind-glow)`} transform="rotate(-9 186 84)" />
            <ellipse cx="456" cy="185" rx="172" ry="79" fill={`url(#${id}-wind-glow)`} transform="rotate(-8 456 185)" />
            <ellipse cx="348" cy="142" rx="132" ry="45" fill={`url(#${id}-wind-glow)`} opacity=".7" />
          </pattern>
        </defs>
        <rect width="100%" height={mistHeight} fill={`url(#${id}-wind-bank)`} />
      </svg>
      <svg className="campaign-mist-wind campaign-mist-wind-ribbons" width={length + windTileWidth} height={mistHeight}>
        <defs>
          <linearGradient id={`${id}-wind-ribbon`} x2="0" y2="1">
            <stop stopColor="var(--mist-crest)" stopOpacity="0" />
            <stop offset=".38" stopColor="var(--mist-crest)" />
            <stop offset="1" stopColor="var(--mist-crest)" stopOpacity="0" />
          </linearGradient>
          <pattern id={`${id}-wind-ribbons`} width={windTileWidth} height={mistHeight} patternUnits="userSpaceOnUse">
            <path d="M0 94 C86 63 165 120 247 119 S370 72 459 86 S555 125 640 94 L640 139 C557 164 528 114 456 123 S333 165 244 158 S86 113 0 139 Z"
              fill={`url(#${id}-wind-ribbon)`} />
            <path d="M0 201 C77 224 157 167 238 174 S375 225 466 203 S548 181 640 201 L640 229 C548 209 552 215 469 238 S321 212 236 209 S78 247 0 229 Z"
              fill={`url(#${id}-wind-ribbon)`} opacity=".76" />
          </pattern>
        </defs>
        <rect width="100%" height={mistHeight} fill={`url(#${id}-wind-ribbons)`} />
      </svg>
    </div>
    {depths.map((depth, index) => (
      <div key={depth} className={`campaign-mist-layer campaign-mist-layer-${index}`}>
        <div className="campaign-mist-art" ref={(element) => { layers.current[index] = element; }}
          style={{ width: length + bleed * 2, left: -bleed }}>
          <div className="campaign-mist-ambient">
            <svg width="100%" height={mistHeight} className="campaign-mist-silhouette">
              <defs>
                <linearGradient id={`${id}-bank-${index}`} x2="0" y2="1">
                  <stop stopColor="var(--mist-silver)" stopOpacity=".12" />
                  <stop offset=".48" stopColor="var(--mist-silver)" stopOpacity=".8" />
                  <stop offset="1" stopColor="var(--mist-silver)" stopOpacity=".07" />
                </linearGradient>
                <radialGradient id={`${id}-light-${index}`}>
                  <stop stopColor={index === 1 ? 'var(--mist-warm)' : 'var(--mist-silver)'} stopOpacity=".53" />
                  <stop offset="1" stopColor="var(--mist-silver)" stopOpacity="0" />
                </radialGradient>
                <pattern id={`${id}-waves-${index}`} width="620" height={mistHeight} patternUnits="userSpaceOnUse">
                  {index === 0 && <>
                    <path d="M0 102 C96 67 148 119 230 90 S367 50 433 82 S539 127 620 102 L620 225 C538 248 498 197 409 221 S221 245 147 220 S59 207 0 225 Z" fill={`url(#${id}-bank-${index})`} />
                    <ellipse cx="302" cy="148" rx="218" ry="94" fill={`url(#${id}-light-${index})`} />
                  </>}
                  {index === 1 && <>
                    <path d="M0 121 C92 149 128 79 225 104 S343 161 439 125 S530 97 620 121 L620 184 C518 150 473 225 368 204 S253 158 150 192 S63 213 0 184 Z" fill={`url(#${id}-bank-${index})`} />
                    <path d="M0 174 C95 144 154 208 269 170 S404 153 493 183 S570 186 620 174 L620 224 C543 236 525 209 455 211 S333 244 238 210 S100 234 0 224 Z" fill={`url(#${id}-bank-${index})`} opacity=".45" />
                    <ellipse cx="368" cy="164" rx="239" ry="58" fill={`url(#${id}-light-${index})`} />
                  </>}
                  {index === 2 && <path d="M0 167 C99 144 152 182 233 156 S342 127 418 155 S542 193 620 167 L620 208 C537 223 491 178 411 188 S316 218 227 197 S78 194 0 208 Z" fill={`url(#${id}-bank-${index})`} opacity=".54" />}
                </pattern>
              </defs>
              <rect width="100%" height={mistHeight} fill={`url(#${id}-waves-${index})`} />
            </svg>
            {index === 2 && Array.from({ length: wispCount }, (_, wisp) => (
              <div key={wisp} ref={(element) => { wisps.current[wisp] = element; }}
                className="campaign-mist-wisp" style={{ left: wisp * wispSpacing - 17, top: wispHeight[wisp % wispHeight.length] - 28 }}>
                <svg viewBox="0 0 220 56" width="220" height="56">
                  <path d="M2 33 C30 11 53 26 84 15 C118 1 143 12 171 19 C193 24 207 19 218 17 C198 34 178 38 155 33 C129 29 108 38 78 41 C44 46 24 31 2 33 Z"
                    fill={`url(#${id}-light-${index})`} />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>;
}
