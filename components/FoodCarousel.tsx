"use client";

import { useRef } from "react";
import { foods } from "@/lib/Constants";
import FoodCard from "./FoodCard";

const FoodCarousel = () => {
  const scrollRef = useRef<HTMLUListElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -700,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 700,
      behavior: "smooth",
    });
  };

  return (
    <section id="FoodCarousel" className="mt-20">
      {/* Header */}
      <div className="mb-7 flex items-center justify-between px-6 md:px-20">
        <h3 className="font-playfair text-3xl">
          Featured Dishes
        </h3>

        <div className="hidden md:flex gap-3">
          <button
            onClick={scrollLeft}
            className="rounded-full border px-4 py-2 hover:bg-[var(--primary)] hover:text-white transition-colors"
          >
            ←
          </button>

          <button
            onClick={scrollRight}
            className="rounded-full border px-4 py-2 hover:bg-[var(--primary)] hover:text-white transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="px-6 md:px-20"> 
        <ul
        ref={scrollRef}
        className="
          flex
          gap-6
          overflow-x-auto
          scroll-smooth
          snap-x
          snap-mandatory
          scrollbar-none
          pb-6
        "
      >
        {foods.map((food) => (
          <li
            key={food.name}
            className="shrink-0 snap-start"
          >
            <FoodCard {...food} />
          </li>
        ))}
      </ul>
    </div>
    </section>
  );
};

export default FoodCarousel;