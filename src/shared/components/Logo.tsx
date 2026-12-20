import LogoIcon from "@/shared/icons/LogoIcon";
import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export default function Logo({ ...props }: Props) {
  return (
    <a href="/" aria-label="Go to Manage home page (logo)">
      <LogoIcon {...props} />
    </a>
  );
}
