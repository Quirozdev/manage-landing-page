import { useEffect, useRef, useState } from "react";
import HamburgerIcon from "@/assets/images/icon-hamburger.svg";
import CloseIcon from "@/assets/images/icon-close.svg";
import { HEADER_NAVIGATION_LINKS } from "@/shared/constants/navigation-links.const";

export default function MobileMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-navigation"
        className={`cursor-pointer xl:hidden ${isMobileMenuOpen ? "w-0" : ""}`}
        onClick={() => {
          setIsMobileMenuOpen(true);
        }}
      >
        <img src={HamburgerIcon} alt="" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="backdrop:bg-black-overlay-gradient top-10 left-1/2 w-screen -translate-x-1/2 bg-transparent px-3 md:px-6"
        onClose={() => setIsMobileMenuOpen(false)}
        closedby="any"
      >
        <div className="flex flex-col gap-y-10">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="cursor-pointer self-end xl:hidden"
            onClick={() => {
              setIsMobileMenuOpen(false);
            }}
          >
            <img src={CloseIcon} alt="" />
          </button>
          <nav aria-label="Mobile navigation">
            <ul className="flex list-none flex-col items-center gap-y-6 bg-white py-10">
              {HEADER_NAVIGATION_LINKS.map((navigationLink) => {
                return (
                  <li
                    key={navigationLink.label}
                    className="text-preset-4-bold text-blue-950 hover:opacity-50"
                  >
                    <a
                      href={navigationLink.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {navigationLink.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
