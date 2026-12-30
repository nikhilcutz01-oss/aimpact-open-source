"use client";

import React, { useRef } from "react";
import { AimIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { REVIEWS } from "@/data/sections";

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="sec">
      <div className="wrap">
        <Reveal className="text-center max-w-[34ch] mx-auto mb-9 md:mb-12">
          <h2 className="h2 text-[#0A1228]">
            What creators say. <em>Real experiences.</em>
          </h2>
        </Reveal>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4 snap-x snap-mandatory"
        >
          {REVIEWS.map((review) => (
            <article
              key={review.title}
              className="card-surface p-6 w-[280px] sm:w-[310px] shrink-0 snap-start flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-[12px] bg-[#0A1228] text-white flex items-center justify-center mb-4">
                  <AimIcon name="quote" className="w-5 h-5" />
                </div>
                <h3 className="text-[17px] font-bold text-[#0A1228] tracking-tight">
                  {review.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B5672]">
                  {review.quote}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous review"
            className="w-10 h-10 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(0,85,255,0.55)] transition-transform hover:scale-108 cursor-pointer"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next review"
            className="w-10 h-10 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(0,85,255,0.55)] transition-transform hover:scale-108 cursor-pointer"
          >
            ›
          </button>
        </div>

        <p className="fine text-center mt-4">
          Community feedback examples; individual results depend on your footage and consistency.
        </p>
      </div>
    </section>
  );
}
