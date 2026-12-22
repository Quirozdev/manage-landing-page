import FacebookIcon from "@/shared/icons/FacebookIcon";
import InstagramIcon from "@/shared/icons/InstagramIcon";
import PinterestIcon from "@/shared/icons/PinterestIcon";
import TwitterIcon from "@/shared/icons/TwitterIcon";
import YoutubeIcon from "@/shared/icons/YoutubeIcon";

export default function SocialMediaSection() {
  const socialMedias = [
    {
      href: "https://facebook.com",
      icon: <FacebookIcon className="text-white hover:text-orange-400" />,
    },
    {
      href: "https://youtube.com",
      icon: <YoutubeIcon className="text-white hover:text-orange-400" />,
    },
    {
      href: "https://x.com",
      icon: <TwitterIcon className="text-white hover:text-orange-400" />,
    },
    {
      href: "https://pinterest.com",
      icon: <PinterestIcon className="text-white hover:text-orange-400" />,
    },
    {
      href: "https://instagram.com",
      icon: <InstagramIcon className="text-white hover:text-orange-400" />,
    },
  ];

  return (
    <div className="flex items-center justify-center gap-x-8 xl:gap-x-4">
      {socialMedias.map((socialMedia) => {
        return (
          <a
            key={socialMedia.href}
            href={socialMedia.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {socialMedia.icon}
          </a>
        );
      })}
    </div>
  );
}
