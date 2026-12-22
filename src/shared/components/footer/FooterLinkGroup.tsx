import FooterLink from "@/shared/components/footer/FooterLink";

interface Props {
  links: {
    href: string;
    label: string;
  }[];
}

export default function FooterLinkGroup({ links }: Props) {
  return (
    <div className="grid grid-cols-1 gap-y-2 md:grid-flow-col-dense md:grid-rows-2 md:gap-x-11 xl:min-w-63.75 xl:grid-flow-col xl:grid-rows-4">
      {links.slice(0, 4).map((navigationLink) => {
        return (
          <FooterLink
            key={navigationLink.label}
            href={navigationLink.href}
            label={navigationLink.label}
          />
        );
      })}
    </div>
  );
}
