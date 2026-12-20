import Review from "@/features/reviews/components/Review";
import { REVIEWS } from "@/features/reviews/constants/reviews.const";
import Button from "@/shared/components/Button";
import Marquee from "@/shared/components/Marquee";
import { cn } from "@/shared/utils/cn";
import { useRef, useState } from "react";

export default function ReviewsSection() {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="flex flex-col gap-y-10 md:gap-y-16">
      <h2 className="text-preset-3 md:text-preset-2 text-center text-blue-950">
        What they’ve said
      </h2>
      <div className="flex flex-col items-center gap-y-8 md:gap-y-16">
        <div
          className="flex transition-transform duration-700 ease-in-out xl:hidden"
          ref={containerRef}
        >
          {REVIEWS.map((review) => {
            return (
              <Review
                key={review.name}
                name={review.name}
                description={review.description}
                avatarSrc={review.avatarSrc}
              />
            );
          })}
        </div>
        <div className="hidden xl:block">
          <Marquee speed={360}>
            <div className="flex">
              {REVIEWS.map((review) => {
                return (
                  <Review
                    key={review.name}
                    name={review.name}
                    description={review.description}
                    avatarSrc={review.avatarSrc}
                  />
                );
              })}
              {REVIEWS.map((review) => {
                return (
                  <Review
                    key={review.name}
                    name={review.name}
                    description={review.description}
                    avatarSrc={review.avatarSrc}
                  />
                );
              })}
            </div>
          </Marquee>
        </div>
        <div className="flex items-center gap-x-2 xl:hidden">
          {REVIEWS.map((_, i) => {
            return (
              <button
                key={i}
                className={cn(
                  "h-1.75 w-1.75 cursor-pointer rounded-full border border-orange-400",
                  i === currentReviewIndex && "bg-orange-400",
                )}
                onClick={() => {
                  setCurrentReviewIndex(i);
                  if (containerRef.current) {
                    containerRef.current.style.transform = `translateX(-${i * 100}%)`;
                  }
                }}
              ></button>
            );
          })}
        </div>
        <Button>Get Started</Button>
      </div>
    </section>
  );
}
