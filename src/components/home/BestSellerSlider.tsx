'use client';

import { Children, type CSSProperties, type ReactNode } from 'react';
import { InfiniteBelt } from './InfiniteBelt';

/**
 * The best sellers. On phones and tablets they sit on a belt that keeps moving left and can be swiped either way:
 * one large card with the next one peeking in on small phones, three on large phones and four on tablets.
 * On laptops (lg and up) they are simply listed, each perfume once, four to a row across the full width.
 */
export function BestSellerSlider({ children, className = '', style, 'data-reveal': reveal }: { children: ReactNode; className?: string; style?: CSSProperties; 'data-reveal'?: boolean }) {
  const slides = Children.toArray(children);
  return (
    <div data-reveal={reveal || undefined} style={style} className={className}>
      <InfiniteBelt
        label="Best sellers"
        count={slides.length}
        className="lg:hidden"
        renderCopy={(copy) =>
          slides.map((slide, index) => (
            <li key={`${copy}-${index}`} className="mr-5 w-[78cqw] shrink-0 sm:mr-6 sm:w-[calc((100cqw-3rem)/3)] md:w-[calc((100cqw-4.5rem)/4)] sm:[&_h3]:text-lg">
              {slide}
            </li>
          ))
        }
      />
      <ul aria-label="Best sellers" className="hidden gap-x-6 gap-y-10 lg:grid lg:grid-cols-4">
        {slides.map((slide, index) => (
          <li key={index} className="min-w-0 [&_h3]:text-lg">
            {slide}
          </li>
        ))}
      </ul>
    </div>
  );
}
