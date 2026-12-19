import type { Review as ReviewType } from "@/features/reviews/model/reviews.types";

type Props = ReviewType;

export default function Review({ name, description, avatarSrc }: Props) {
  return (
    <div className="flex w-full shrink-0 flex-col items-center gap-y-6 xl:w-auto xl:min-w-140 xl:shrink">
      <img
        src={avatarSrc}
        alt={`${name}'s avatar`}
        className="h-18 w-18 rounded-full"
      />
      <p className="text-preset-4-bold text-center text-blue-950">{name}</p>
      <p className="text-preset-5-regular md:text-preset-4-regular max-w-72.5 text-center text-blue-950 opacity-50 md:max-w-115">
        “{description}”
      </p>
    </div>
  );
}
