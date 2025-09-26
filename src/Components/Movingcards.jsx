import React, { useEffect, useState, useRef } from "react";

// Tailwind `cn` helper for merging classes
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className
}) => {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);

  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current.appendChild(duplicatedItem);
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  function getDirection() {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty("--animation-direction", "forwards");
      } else {
        containerRef.current.style.setProperty("--animation-direction", "reverse");
      }
    }
  }

  function getSpeed() {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 pb-6", // increased spacing & padding
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item) => (
          <li
            key={item.name}
            className="relative w-[400px] md:w-[500px] max-w-full shrink-0 
                       rounded-2xl border border-yellow-300 
                       bg-[linear-gradient(180deg,#fff9c4,#fff176)] 
                       px-10 py-8 shadow-lg 
                       dark:border-yellow-600 dark:bg-[linear-gradient(180deg,#fbc02d,#f9a825)]"
          >
            <blockquote>
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 
                           h-[calc(100%_+_6px)] w-[calc(100%_+_6px)] rounded-2xl
                           bg-yellow-200 dark:bg-yellow-700"
              ></div>
              <span className="relative z-20 text-base leading-[1.8] font-medium text-neutral-900 dark:text-gray-100">
                {item.quote}
              </span>
              <div className="relative z-20 mt-8 flex flex-row items-center">
                <span className="flex flex-col gap-1">
                  <span className="text-sm leading-[1.6] font-semibold text-yellow-800 dark:text-yellow-200">
                    {item.name}
                  </span>
                  <span className="text-sm leading-[1.6] font-normal text-yellow-700 dark:text-yellow-300">
                    {item.title}
                  </span>
                </span>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
