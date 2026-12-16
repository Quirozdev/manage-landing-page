import Logo from "@/shared/components/Logo";
import HamburgurgerIcon from "@/assets/images/icon-hamburger.svg";
import Button from "@/shared/components/Button";

export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <Logo />
      <button className="cursor-pointer xl:hidden">
        <img src={HamburgurgerIcon} alt="" />
      </button>
      <ul className="hidden list-none items-center gap-x-8 xl:flex">
        <li className="text-preset-5-medium text-blue-950 hover:opacity-50">
          <a href="#">Pricing</a>
        </li>
        <li className="text-preset-5-medium text-blue-950 hover:opacity-50">
          <a href="#">Product</a>
        </li>
        <li className="text-preset-5-medium text-blue-950 hover:opacity-50">
          <a href="#">About Us</a>
        </li>
        <li className="text-preset-5-medium text-blue-950 hover:opacity-50">
          <a href="#">Careers</a>
        </li>
        <li className="text-preset-5-medium text-blue-950 hover:opacity-50">
          <a href="#">Community</a>
        </li>
      </ul>
      <Button className="hidden xl:flex">Get Started</Button>
    </header>
  );
}
