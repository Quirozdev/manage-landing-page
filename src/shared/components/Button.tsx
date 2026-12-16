type Props = React.ComponentProps<"button">;

export default function Button({ children, className, ...props }: Props) {
  return (
    <button
      className={`text-preset-5-bold hover:bg-orange-350 flex w-fit cursor-pointer items-center justify-center rounded-3xl bg-orange-400 px-8 py-4 text-center text-white shadow-[0px_15px_15px_-10px_rgb(255,159,142)] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
