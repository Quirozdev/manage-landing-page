import Button from "@/shared/components/Button";
import BgSimplifySectionMobile from "@/assets/images/bg-simplify-section-mobile.svg";
import BgSimplifySectionDesktop from "@/assets/images/bg-simplify-section-desktop.svg";

export default function SimplifySection() {
  return (
    <section className="relative overflow-hidden bg-orange-400 px-10 py-23.5">
      <img
        src={BgSimplifySectionMobile}
        alt=""
        className="absolute left-0 xl:hidden"
      />
      <img
        src={BgSimplifySectionDesktop}
        alt=""
        className="absolute bottom-0 hidden xl:block"
      />
      <div className="relative z-10 mx-auto flex flex-col items-center gap-y-10 md:max-w-110 xl:max-w-6xl xl:flex-row xl:justify-between">
        <h2 className="text-preset-2 text-center text-white">
          Simplify how your team works today.
        </h2>
        <Button variant="secondary" className="py-3!">
          <span className="group-hover:opacity-50">Get Started</span>
        </Button>
      </div>
    </section>
  );
}
