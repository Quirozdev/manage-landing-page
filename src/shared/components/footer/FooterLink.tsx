interface Props {
  label: string;
  href: string;
}

export default function FooterLink({ label, href }: Props) {
  return (
    <a
      key={label}
      href={href}
      className="text-preset-4-regular cursor-pointer text-white hover:text-orange-400"
    >
      {label}
    </a>
  );
}
