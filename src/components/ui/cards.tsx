import React from "react";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  description?: string;
  imageUrl: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
}

/**
 * Displays a grid of photography cards with a hover-reveal spotlight effect.
 * When a card is hovered or focused, it stands out while sibling cards softly dim and blur.
 */
export const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
}) => {
  return (
    <div
      role="list"
      className={cn(
        "hover-reveal-grid group grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="listitem"
          aria-label={`${item.title}, ${item.subtitle}`}
          tabIndex={0}
          className={cn(
            "hover-reveal-card relative min-h-[380px] cursor-pointer overflow-hidden rounded-2xl bg-cover bg-center shadow-lg transition-all duration-500 ease-in-out",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C3C8C] focus-visible:ring-offset-2",
            cardClassName
          )}
          style={{ backgroundImage: `url(${item.imageUrl})` }}
        >
          {/* Gradient scrim for high-contrast white typography */}
          <div className="hover-reveal-card__scrim absolute inset-0" aria-hidden="true" />

          {/* Card Content */}
          <div className="hover-reveal-card__content absolute inset-x-0 bottom-0 p-6">
            <p className="hover-reveal-card__subtitle">{item.subtitle}</p>
            <h3 className="hover-reveal-card__title">{item.title}</h3>
            {item.description ? (
              <p className="hover-reveal-card__desc">{item.description}</p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HoverRevealCards;
