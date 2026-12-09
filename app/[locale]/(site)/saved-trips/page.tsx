import { SavedTripsPage } from "@/src/features/saved-trips/components/saved-trips-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

export const metadata = createPageMetadata({
  title: "Saved Trips",
  description:
    "View your saved tours and excursions from Hurghada.",
  path: "/saved-trips",
  noIndex: true,
});

export default function Page() {
  return <SavedTripsPage />;
}

