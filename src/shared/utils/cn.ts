import clsx, { type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "preset-1",
        "preset-2",
        "preset-3",
        "preset-4-bold",
        "preset-4-regular",
        "preset-5-bold",
        "preset-5-medium",
        "preset-5-regular",
        "preset-6",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
