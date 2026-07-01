import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/booking-flow";
import { BUSINESS, SERVICES, getPublicConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Book Now",
  description: "Choose a service, a day, and an open hour with Stephie.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <BookingFlow
      services={SERVICES}
      config={getPublicConfig()}
      initialServiceId={params.service}
      businessName={BUSINESS.name}
      instagram={BUSINESS.instagram}
    />
  );
}
