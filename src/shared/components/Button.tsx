type Props = React.ComponentProps<"button">;

export default function Button({ children, className, ...props }: Props) {
  return (
    <button
      className={`text-preset-5-bold hover:bg-orange-350 flex cursor-pointer items-center justify-center rounded-3xl bg-orange-400 px-8 py-4 text-center text-white ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
