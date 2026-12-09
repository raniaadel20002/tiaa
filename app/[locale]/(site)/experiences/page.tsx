import { DestinationsPage } from "@/src/features/destinations/components/destinations-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Egypt Experiences & Destinations",
  description:
    "Explore Red Sea experiences and Egypt destinations, with excursions from Hurghada to Luxor and Cairo.",
  path: "/experiences",
});

export default function Page() {
  return <DestinationsPage />;
}
