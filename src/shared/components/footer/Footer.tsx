import ContactForm from "@/shared/components/footer/ContactForm";
import FooterLinksSection from "@/shared/components/footer/FooterLinksSection";
import SocialMediaSection from "@/shared/components/footer/SocialMediaSection";
import Logo from "@/shared/components/Logo";

export default function Footer() {
  return (
    <footer className="flex justify-center bg-gray-950">
      <div className="flex flex-col gap-y-12 px-6 py-10 md:mx-auto md:max-w-112.5 md:px-0 xl:max-w-none xl:flex-row-reverse xl:gap-x-4">
        <ContactForm />
        <FooterLinksSection />
        <div className="flex flex-col gap-y-14 px-5 xl:mr-24">
          <div className="flex flex-col items-center gap-y-14 xl:flex-col-reverse xl:items-start xl:gap-y-21">
            <SocialMediaSection />
            <Logo className="text-white" />
          </div>
          <p className="text-preset-5-medium text-center text-white opacity-50 xl:hidden">
            Copyright 2020. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
