import { FOOTER_NAVIGATION_LINKS } from "@/shared/constants/navigation-links.const";

export default function FooterLinksSection() {
  return (
    <div className="flex items-start justify-between px-6 md:gap-x-11 md:px-0 xl:gap-x-8">
      <div className="grid grid-cols-1 gap-y-2 md:grid-flow-col-dense md:grid-rows-2 md:gap-x-11 xl:min-w-63.75 xl:grid-flow-col xl:grid-rows-4">
        {FOOTER_NAVIGATION_LINKS.slice(0, 4).map((navigationLink) => {
          return (
            <a
              key={navigationLink.label}
              href={navigationLink.href}
              className="text-preset-4-regular cursor-pointer text-white hover:text-orange-400"
            >
              {navigationLink.label}
            </a>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-y-2 md:grid-flow-col-dense md:grid-rows-2 md:gap-x-11 xl:min-w-63.75 xl:grid-flow-col xl:grid-rows-4">
        {FOOTER_NAVIGATION_LINKS.slice(4, 7).map((navigationLink) => {
          return (
            <a
              key={navigationLink.label}
              href={navigationLink.href}
              className="text-preset-4-regular cursor-pointer text-white hover:text-orange-400"
            >
              {navigationLink.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
