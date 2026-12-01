import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function DiagonalCarousel({
  items = [],
  activeIndex,
  defaultActiveIndex = 0,
  onActiveIndexChange,
  loop = false,
  slideSize = 260,
  rotationStep = 30,
  verticalStep = 120,
  inactiveScale = 0.6,
  showControls = true,
  showDots = true,
  viewportClassName = "",
  slideClassName = "",
  imageClassName = "",
  labelClassName = "",
  controlsClassName = "",
  className = "",
  onKeyDown,
  tabIndex,
  ...props
}) {
  const maxIndex = Math.max(0, items.length - 1);
  const [uncontrolledIndex, setUncontrolledIndex] = React.useState(() =>
    clamp(defaultActiveIndex, 0, maxIndex)
  );
  const currentIndex = clamp(activeIndex ?? uncontrolledIndex, 0, maxIndex);
  const safeSlideSize = Math.max(120, Number(slideSize) || 260);
  const safeInactiveScale = clamp(Number(inactiveScale) || 0.6, 0.35, 1);

  const selectSlide = React.useCallback((nextIndex) => {
    if (!items.length) return;
    const resolvedIndex = loop
      ? ((nextIndex % items.length) + items.length) % items.length
      : clamp(nextIndex, 0, maxIndex);
    if (activeIndex === undefined) setUncontrolledIndex(resolvedIndex);
    onActiveIndexChange?.(resolvedIndex);
  }, [activeIndex, items.length, loop, maxIndex, onActiveIndexChange]);

  const handleKeyDown = (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(currentIndex + 1);
    }
  };

  if (!items.length) return null;

  const isPreviousDisabled = !loop && currentIndex === 0;
  const isNextDisabled = !loop && currentIndex === maxIndex;
  const transition = "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Diagonal image carousel"
      tabIndex={tabIndex ?? 0}
      onKeyDown={handleKeyDown}
      className={`relative isolate h-full w-full overflow-hidden ${className}`}
      {...props}
    >
      <div className={`absolute inset-0 overflow-hidden ${viewportClassName}`}>
        <div
          className="absolute left-1/2 top-[30%] flex w-fit"
          style={{
            transform: `translateX(calc(-${currentIndex * safeSlideSize + safeSlideSize / 2}px))`,
            transition,
          }}
        >
          {items.map((item, index) => {
            const isActive = currentIndex === index;
            const distance = index - currentIndex;
            return (
              <div
                key={`${item.src}-${index}`}
                className={`flex shrink-0 flex-col items-center gap-2 will-change-transform ${slideClassName}`}
                style={{
                  width: safeSlideSize,
                  transform: `translateY(${distance * verticalStep}px) rotate(${distance * rotationStep}deg) scale(${isActive ? 1 : safeInactiveScale})`,
                  transition,
                }}
              >
                <p
                  className={`whitespace-nowrap text-sm ${labelClassName}`}
                  style={{ opacity: isActive ? 1 : 0, transition }}
                >
                  {item.title}
                </p>
                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-current={isActive ? "true" : undefined}
                  className="aspect-square w-full cursor-pointer"
                  onClick={() => selectSlide(index)}
                >
                  <img
                    src={item.src}
                    alt={item.alt ?? item.title}
                    draggable={false}
                    className={`h-full w-full select-none rounded-2xl object-cover shadow-xl ${imageClassName}`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {showControls && (
        <div className={`absolute inset-x-4 bottom-5 z-10 mx-auto flex w-fit items-center justify-center gap-3 rounded-full border border-neutral-300/80 bg-neutral-200/70 px-2 text-neutral-700 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-neutral-900/70 dark:text-neutral-100 ${controlsClassName}`}>
          <button
            type="button"
            aria-label="Show previous slide"
            disabled={isPreviousDisabled}
            className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-white/10"
            onClick={() => selectSlide(currentIndex - 1)}
          >
            <ChevronLeft className="size-5" />
          </button>
          {showDots && (
            <div className="flex items-center justify-center gap-2">
              {items.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  aria-label={`Show slide ${index + 1}: ${item.title}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full bg-current transition-[width,opacity] duration-300 ${currentIndex === index ? "w-7 opacity-100" : "w-2 opacity-30"}`}
                  onClick={() => selectSlide(index)}
                />
              ))}
            </div>
          )}
          <button
            type="button"
            aria-label="Show next slide"
            disabled={isNextDisabled}
            className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-white/10"
            onClick={() => selectSlide(currentIndex + 1)}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default DiagonalCarousel;
