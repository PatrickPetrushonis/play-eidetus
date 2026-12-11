import { Children, useEffect, useState, type ReactNode } from 'react';

const AUTOPLAY_MS = 10000;
const SPEED_MS = 800;

// One class per stage position, so every class name is a complete string. The
// stylesheet moves the stage by one slide width per position (_carousel.scss);
// a carousel holds at most five slides plus the clone of the first.
const POSITION_CLASSES = [
  'is-position-0',
  'is-position-1',
  'is-position-2',
  'is-position-3',
  'is-position-4',
  'is-position-5',
];

type CarouselProps = {
  children: ReactNode;
  label: string;
};

// One slide at a time, looping, autoplaying every 10 seconds and pausing while
// hovered or focused; autoplay is off when the operating system asks for
// reduced motion. Uses the owl-carousel class names so the owl stylesheet
// applies.
const Carousel = ({ children, label }: CarouselProps) => {
  const slides = Children.toArray(children);
  const count = slides.length;
  const [position, setPosition] = useState(0);
  const [animated, setAnimated] = useState(true);
  const [paused, setPaused] = useState(false);

  // Advance after the autoplay delay; restarts after every slide change.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (paused || reduced || count < 2) return;

    const timer = setTimeout(() => {
      setAnimated(true);
      setPosition((current) => current + 1);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [paused, position, count]);

  // Position `count` is the clone of the first slide; once the slide to it has
  // finished, jump back to the real first slide without animating.
  useEffect(() => {
    if (position !== count) return;

    const timer = setTimeout(() => {
      setAnimated(false);
      setPosition(0);
    }, SPEED_MS);

    return () => clearTimeout(timer);
  }, [position, count]);

  useEffect(() => {
    if (animated) return;

    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimated(true)));

    return () => cancelAnimationFrame(frame);
  }, [animated]);

  const goTo = (index: number) => {
    setAnimated(true);
    setPosition(index);
  };

  const positionClass = POSITION_CLASSES[Math.min(position, POSITION_CLASSES.length - 1)];

  return (
    <div
      className="owl-carousel owl-theme owl-loaded"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="owl-stage-outer">
        <div
          className={
            animated ? `owl-stage ${positionClass}` : `owl-stage ${positionClass} is-instant`
          }
        >
          {slides.map((slide, index) => (
            <div
              className={index === position % count ? 'owl-item active' : 'owl-item'}
              role="group"
              aria-roledescription="slide"
              key={index}
            >
              {slide}
            </div>
          ))}
          {count > 0 && (
            <div className="owl-item cloned" aria-hidden="true" key="clone">
              {slides[0]}
            </div>
          )}
        </div>
      </div>
      <div className="owl-dots">
        {slides.map((_, index) => (
          <button
            type="button"
            className={index === position % count ? 'owl-dot active' : 'owl-dot'}
            aria-label={`Slide ${index + 1}`}
            onClick={() => goTo(index)}
            key={index}
          >
            <span></span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
