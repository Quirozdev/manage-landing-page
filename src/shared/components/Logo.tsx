import SvgLogo from "@/assets/images/logo.svg";

export default function Logo() {
  return (
    <a href="/">
      <img src={SvgLogo} alt="Manage company logo" />
    </a>
  );
}
