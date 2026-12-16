import IllustrationIntroImg from "@/assets/images/illustration-intro.svg";
import Button from "@/shared/components/Button";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-y-6 md:gap-y-12 xl:flex-row-reverse">
      <img
        src={IllustrationIntroImg}
        alt="Charts and percentages representing productivity gains"
        className="w-full max-w-135"
      />
      <article className="flex flex-col gap-y-6">
        <h1 className="text-preset-2 xl:text-preset-1 text-center text-blue-950 xl:text-left">
          Bring everyone together to build better products.
        </h1>
        <div className="flex flex-col items-center gap-y-8 md:gap-y-6 xl:items-start">
          <p className="text-preset-4-regular text-center text-blue-950 opacity-50 xl:max-w-90 xl:text-left">
            Manage makes it simple for software teams to plan day-to-day tasks
            while keeping the larger team goals in view.
          </p>
          <Button>Get Started</Button>
        </div>
      </article>
    </section>
  );
}
