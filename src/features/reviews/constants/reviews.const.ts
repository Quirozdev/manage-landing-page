import AnishaAvatar from "@/assets/images/avatar-anisha.png";
import AliAvatar from "@/assets/images/avatar-ali.png";
import RichardAvatar from "@/assets/images/avatar-richard.png";
import ShanaiAvatar from "@/assets/images/avatar-shanai.png";
import type { Review } from "@/features/reviews/model/reviews.types";

export const REVIEWS: Review[] = [
  {
    name: "Anisha Li",
    description:
      "Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.",
    avatarSrc: AnishaAvatar,
  },
  {
    name: "Ali Bravo",
    description:
      "We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.",
    avatarSrc: AliAvatar,
  },
  {
    name: "Richard Watts",
    description:
      "Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!",
    avatarSrc: RichardAvatar,
  },
  {
    name: "Shanai",
    description: "Very nice product!",
    avatarSrc: ShanaiAvatar,
  },
] as const;
