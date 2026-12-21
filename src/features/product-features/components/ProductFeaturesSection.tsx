import ProductFeature from "@/features/product-features/components/ProductFeature";
import { PRODUCT_FEATURES } from "@/features/product-features/constants/product-features.const";
import BgPattern from "@/assets/images/bg-tablet-pattern.svg";

export default function ProductFeaturesSection() {
  return (
    <section className="relative flex flex-col gap-y-10 md:gap-y-8 xl:flex-row xl:justify-between">
      <img
        src={BgPattern}
        alt=""
        className="absolute top-[-40%] right-[-40%] -z-10 h-94.5 w-42.5 object-contain md:top-[-40%] md:right-[-20%] xl:top-[40%] xl:left-[-75%] xl:h-auto xl:w-auto"
      />
      <div className="flex flex-col gap-y-6 text-center md:mx-auto md:max-w-125 xl:mx-0 xl:max-w-111.25 xl:text-left">
        <h2 className="text-preset-3 md:text-preset-2 text-blue-950">
          What’s different about Manage?
        </h2>
        <p className="text-preset-5-regular md:text-preset-4-regular text-blue-950 opacity-50">
          Manage provides all the functionality your team needs, without the
          complexity. Our software is tailor-made for modern digital product
          teams.
        </p>
      </div>
      <article className="flex flex-col gap-y-10 xl:max-w-135">
        {PRODUCT_FEATURES.map((feature) => {
          return (
            <ProductFeature
              key={feature.id}
              id={feature.id}
              title={feature.title}
              description={feature.description}
            />
          );
        })}
      </article>
    </section>
  );
}
