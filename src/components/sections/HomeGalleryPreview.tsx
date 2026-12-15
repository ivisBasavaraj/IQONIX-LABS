import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { GALLERY_ITEMS } from '../../data/gallery';

export const HomeGalleryPreview: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const scrimRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Continuous animation state in refs for 60–120fps jitter-free movement
  const scrollPosRef = useRef<number>(2);
  const velocityRef = useRef<number>(0);
  const targetVelocityRef = useRef<number>(0);
  const cursorNxRef = useRef<number>(0);
  const smoothNxRef = useRef<number>(0);
  const isHoveringRef = useRef<boolean>(false);
  const snapTargetRef = useRef<number | null>(null);

  // Touch / swipe tracking refs
  const touchStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    lockAxis: 'x' | 'y' | null;
    dragDistance: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    lockAxis: null,
    dragDistance: 0,
  });

  const totalItems = GALLERY_ITEMS.length;

  useEffect(() => {
    let rafId = 0;
    let lastTimestamp = performance.now();

    const getSpacing = (width: number) => {
      if (width < 640) {
        return { step1: 86, step2: 148, step3: 205 };
      }
      if (width < 1024) {
        return { step1: 155, step2: 280, step3: 370 };
      }
      return { step1: 215, step2: 395, step3: 505 };
    };

    const interpolateX = (d: number, spacing: { step1: number; step2: number; step3: number }) => {
      const sign = Math.sign(d);
      const abs = Math.abs(d);
      if (abs <= 1) {
        return sign * abs * spacing.step1;
      }
      if (abs <= 2) {
        return sign * (spacing.step1 + (abs - 1) * (spacing.step2 - spacing.step1));
      }
      return sign * (spacing.step2 + Math.min(abs - 2, 1) * (spacing.step3 - spacing.step2));
    };

    const applyCardTransforms = () => {
      const stageWidth = stageRef.current?.clientWidth || window.innerWidth;
      const spacing = getSpacing(stageWidth);
      const pos = scrollPosRef.current;

      for (let i = 0; i < totalItems; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        // Signed wrapped circular distance in (-totalItems/2, totalItems/2]
        let d = (((i - pos) % totalItems) + totalItems) % totalItems;
        if (d > totalItems / 2) d -= totalItems;

        const absD = Math.abs(d);
        const x = interpolateX(d, spacing);
        const scale = Math.max(0.58, 1 - 0.14 * absD);

        let opacity = 0;
        if (absD <= 2.0) {
          opacity = 1 - absD * 0.08;
        } else if (absD < 2.65) {
          opacity = 0.84 * (1 - (absD - 2.0) / 0.65);
        }

        const zIndex = Math.round(100 - absD * 20);
        const isVisible = opacity > 0.01;
        const isCenterFocus = absD < 0.45;

        card.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.visibility = isVisible ? 'visible' : 'hidden';
        card.style.pointerEvents = isVisible ? 'auto' : 'none';
        card.style.boxShadow = isCenterFocus
          ? '0 24px 60px rgba(0, 27, 64, 0.22)'
          : '0 14px 36px rgba(0, 27, 64, 0.14)';
        card.style.borderColor = isCenterFocus
          ? 'rgba(255, 255, 255, 0.85)'
          : 'rgba(255, 255, 255, 0.5)';

        // Subtle inner image parallax for depth without edge gaps
        const img = imgRefs.current[i];
        if (img) {
          const parallaxShift = Math.max(-8, Math.min(8, -d * 3.2 - smoothNxRef.current * 4.5));
          img.style.transform = `scale(1.08) translate3d(${parallaxShift.toFixed(2)}px, 0, 0)`;
        }

        const scrim = scrimRefs.current[i];
        if (scrim) {
          scrim.style.opacity = isCenterFocus ? '1' : '0.9';
        }
      }
    };

    const animate = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      // Update scroll position from touch drag, snap target, or cursor velocity
      if (!touchStateRef.current.active) {
        if (snapTargetRef.current !== null && !isHoveringRef.current) {
          const diff = snapTargetRef.current - scrollPosRef.current;
          if (Math.abs(diff) < 0.002) {
            scrollPosRef.current = snapTargetRef.current;
            snapTargetRef.current = null;
          } else {
            scrollPosRef.current += diff * (1 - Math.exp(-9 * dt));
          }
          velocityRef.current = 0;
        } else {
          const easeRate = isHoveringRef.current ? 8 : 5;
          velocityRef.current +=
            (targetVelocityRef.current - velocityRef.current) * (1 - Math.exp(-easeRate * dt));

          if (!isHoveringRef.current) {
            targetVelocityRef.current *= Math.exp(-4.5 * dt);
            if (Math.abs(targetVelocityRef.current) < 0.005) {
              targetVelocityRef.current = 0;
            }
          }

          scrollPosRef.current += velocityRef.current * dt;
        }
      }

      // Smooth normalized cursor position for internal card image parallax
      smoothNxRef.current += (cursorNxRef.current - smoothNxRef.current) * (1 - Math.exp(-10 * dt));

      applyCardTransforms();
      rafId = requestAnimationFrame(animate);
    };

    // Position cards synchronously before first paint
    applyCardTransforms();
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [totalItems]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));

    isHoveringRef.current = true;
    snapTargetRef.current = null;
    cursorNxRef.current = nx;

    // Small deadzone in dead-center so user can comfortably click the foreground card
    const deadzone = 0.06;
    if (Math.abs(nx) <= deadzone) {
      targetVelocityRef.current = 0;
    } else {
      const normalized = (Math.abs(nx) - deadzone) / (1 - deadzone);
      const speed = Math.pow(normalized, 1.25) * 1.75;
      targetVelocityRef.current = Math.sign(nx) * speed;
    }
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    targetVelocityRef.current = 0;
    cursorNxRef.current = 0;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    snapTargetRef.current = null;
    isHoveringRef.current = false;
    velocityRef.current = 0;
    targetVelocityRef.current = 0;

    touchStateRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastTime: performance.now(),
      lockAxis: null,
      dragDistance: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchStateRef.current;
    if (!state.active || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const totalDx = touch.clientX - state.startX;
    const totalDy = touch.clientY - state.startY;

    if (state.lockAxis === null) {
      if (Math.abs(totalDx) > 6 || Math.abs(totalDy) > 6) {
        state.lockAxis = Math.abs(totalDx) >= Math.abs(totalDy) ? 'x' : 'y';
      } else {
        return;
      }
    }

    if (state.lockAxis === 'y') return;

    const now = performance.now();
    const dx = touch.clientX - state.lastX;
    const dt = Math.max((now - state.lastTime) / 1000, 0.008);
    const stepPixels = window.innerWidth < 640 ? 150 : 210;

    const deltaUnits = -dx / stepPixels;
    scrollPosRef.current += deltaUnits;
    velocityRef.current = Math.max(-4.5, Math.min(4.5, deltaUnits / dt));

    state.lastX = touch.clientX;
    state.lastTime = now;
    state.dragDistance += Math.abs(dx);
  };

  const handleTouchEnd = () => {
    const state = touchStateRef.current;
    if (!state.active) return;
    state.active = false;
    targetVelocityRef.current = 0;
  };

  const handleCardClick = (itemIndex: number) => {
    // Ignore click right after touch drag
    if (touchStateRef.current.dragDistance > 10) return;

    let d = (((itemIndex - scrollPosRef.current) % totalItems) + totalItems) % totalItems;
    if (d > totalItems / 2) d -= totalItems;

    if (Math.abs(d) >= 0.45) {
      isHoveringRef.current = false;
      velocityRef.current = 0;
      targetVelocityRef.current = 0;
      snapTargetRef.current = scrollPosRef.current + d;
    }
  };

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-surface-container-low/40 relative border-b border-primary-container/10 overflow-hidden"
    >
      <Container>
        {/* Left-Aligned Section Header consistent with site layout */}
        <SectionHeading
          tag="Visual Showcase"
          title="Laboratory & Activity Gallery"
          description="A visual preview of our hardware setups, aeronautics test rigs, and tactile student project environments."
        />

        {/* Cursor-Driven Parallax Overlapping 5-Card Stage (Scrollbar Hidden) */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[335px] sm:h-[405px] lg:h-[455px] flex items-center justify-center select-none overflow-hidden no-scrollbar touch-pan-y cursor-ew-resize"
          role="region"
          aria-roledescription="carousel"
          aria-label="Laboratory and activity gallery carousel"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => handleCardClick(idx)}
              className="absolute w-[205px] sm:w-[255px] lg:w-[305px] h-[305px] sm:h-[375px] lg:h-[430px] rounded-[24px] overflow-hidden border border-white/60 will-change-transform cursor-pointer"
            >
              {/* Full-bleed Photo with Inner Parallax */}
              <img
                ref={(el) => {
                  imgRefs.current[idx] = el;
                }}
                src={item.image}
                alt={item.altText}
                draggable={false}
                className="w-full h-full object-cover will-change-transform"
              />

              {/* Subtle Dark Scrim for High Text Readability */}
              <div
                ref={(el) => {
                  scrimRefs.current[idx] = el;
                }}
                className="absolute inset-0 bg-gradient-to-t from-[#071a36]/95 via-[#071a36]/35 to-black/15"
              />

              {/* Top Badges */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-white/90 text-primary backdrop-blur-md shadow-xs">
                  {item.categoryLabel}
                </span>
                {item.isPlaceholder && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/45 text-white/90 backdrop-blur-md border border-white/20">
                    {item.date}
                  </span>
                )}
              </div>

              {/* Bottom Text + White Action Bar */}
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 flex flex-col justify-end">
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-white leading-snug mb-1 line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-[11px] sm:text-caption text-white/80 line-clamp-2 leading-relaxed mb-3">
                  {item.caption}
                </p>

                <Link
                  to="/gallery"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-9 sm:h-10 rounded-xl bg-white hover:bg-on-tertiary-container text-on-surface font-semibold text-xs sm:text-btn flex items-center justify-center gap-1.5 shadow-md transition-colors"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary-container" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomeGalleryPreview;
