import { FaqPage } from "@/src/features/faq/components/faq-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about booking tours, payments, cancellations, pickups, and trips from Hurghada.",
  path: "/faq",
});

export default function Page() {
  return <FaqPage />;
}
