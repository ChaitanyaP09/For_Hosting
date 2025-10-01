import { cn } from "../lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export const HoverEffect = ({ items, className }) => {
  let [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div
      className={cn(
        // ✨ CRITICAL CHANGE: Changed 'lg:grid-cols-3' to 'lg:grid-cols-2'
        // This makes the boxes much wider on large screens.
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-20 py-10 ",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          href={item?.link}
          key={item?.link}
          className="relative group block p-2 h-full w-full " 
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full rounded-3xl bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac] block "
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <Card>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </Card>
        </a>
      ))}
    </div>
  );
};

export const Card = ({ className, children }) => {
  return (
    <div
      className={cn(
        // Adjusted min-height slightly to fit the new, wider proportions.
        "rounded-2xl min-h-[450px] p-12 flex flex-col justify-start bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac] border border-transparent group-hover:border-[#c9b18a] relative z-20",
        className
      )}
    >
      <div className="relative z-50 text-[#5a4a2a] flex flex-col h-full">
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({ className, children }) => {
  return (
    <h4
      className={cn(
        "font-bold tracking-wide mb-5 text-center text-xl text-[#5a4a2a]",
        className
      )}
    >
      {children}
    </h4>
  );
};

export const CardDescription = ({ className, children }) => {
  return (
    <p
      className={cn(
        // line-clamp-8 is a safe measure, but the wider box should handle more text naturally.
        "text-center tracking-wide leading-relaxed text-base text-[#7a6a4a] line-clamp-8",
        className
      )}
    >
      {children}
    </p>
  );
};