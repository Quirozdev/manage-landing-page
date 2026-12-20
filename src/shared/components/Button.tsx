import { cn } from "@/shared/utils/cn";

interface Props extends React.ComponentProps<"button"> {
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className,
  ...props
}: Props) {
  const variantClassesMapping = {
    primary:
      "bg-orange-400 hover:bg-orange-350 text-white shadow-[0px_15px_15px_-10px_rgb(255,159,142)]",
    secondary:
      "bg-white text-orange-400 shadow-[0px_15px_15px_-15px_rgb(0,0,0)]",
  };

  const variantClasses = variantClassesMapping[variant];

  return (
    <button
      className={cn(
        "text-preset-5-bold group flex w-fit cursor-pointer items-center justify-center rounded-3xl px-8 py-4 text-center",
        variantClasses,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
