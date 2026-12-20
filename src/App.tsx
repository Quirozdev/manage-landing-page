import Header from "@/shared/components/Header";
import HeroSection from "@/shared/components/HeroSection";
import BgPattern from "@/assets/images/bg-tablet-pattern.svg";
import ProductFeaturesSection from "@/features/product-features/components/ProductFeaturesSection";
import ReviewsSection from "@/features/reviews/components/ReviewsSection";
import SimplifySection from "@/shared/components/SimplifySection";
import Footer from "@/shared/components/footer/Footer";

function App() {
  return (
    <div className="overflow-x-hidden">
      <div className="relative">
        <img
          src={BgPattern}
          alt=""
          className="absolute top-[-20%] right-[-20%] -z-10 md:-top-50 md:-right-50 xl:-top-35 xl:-right-35"
        />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        <Header />
        <main className="flex flex-col gap-y-28 pt-14 pb-21 md:pt-16 md:pb-24 xl:py-30 xl:pb-45">
          <HeroSection />
          <ProductFeaturesSection />
          <ReviewsSection />
        </main>
      </div>
      <SimplifySection />
      <Footer />
    </div>
  );
}

export default App;
