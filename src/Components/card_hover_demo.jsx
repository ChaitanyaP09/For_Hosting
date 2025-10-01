import { HoverEffect } from "./card_hover_effect";
import { skills } from "../data"; // adjust path accordingly

export function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-8 pt-16"> {/* pt-16 to offset fixed navbar */}
      <h2 className="text-4xl font-extrabold text-[#5a4a2a] mb-10 text-center">
        Our Expertise
      </h2>
      <HoverEffect items={skills} />
    </div>
  );
}
