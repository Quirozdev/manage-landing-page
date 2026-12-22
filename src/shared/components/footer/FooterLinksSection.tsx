import FooterLinkGroup from "@/shared/components/footer/FooterLinkGroup";
import { FOOTER_NAVIGATION_LINKS } from "@/shared/constants/navigation-links.const";

export default function FooterLinksSection() {
  return (
    <div className="flex items-start justify-between px-6 md:gap-x-11 md:px-0 xl:gap-x-8">
      <FooterLinkGroup links={FOOTER_NAVIGATION_LINKS.slice(0, 4)} />
      <FooterLinkGroup links={FOOTER_NAVIGATION_LINKS.slice(4, 7)} />
    </div>
  );
}
