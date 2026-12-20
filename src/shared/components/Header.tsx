import Logo from "@/shared/components/Logo";
import Button from "@/shared/components/Button";
import MobileMenu from "@/shared/components/MobileMenu";
import { HEADER_NAVIGATION_LINKS } from "@/shared/constants/navigation-links.const";

export default function Header() {
  return (
    <header className="relative flex items-center justify-between">
      <Logo />
      <nav>
        <ul className="hidden list-none items-center gap-x-8 xl:flex">
          {HEADER_NAVIGATION_LINKS.map((navigationLink) => {
            return (
              <li
                key={navigationLink.label}
                className="text-preset-5-medium text-blue-950 hover:opacity-50"
              >
                <a href={navigationLink.href}>{navigationLink.label}</a>
              </li>
            );
          })}
        </ul>
      </nav>
      <Button className="hidden xl:flex">Get Started</Button>
      <MobileMenu />
    </header>
  );
}
