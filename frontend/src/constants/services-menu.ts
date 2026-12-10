import type { ServicesMenuContent } from "@/components/services-menu";
import type { ServicesOverviewProps } from "@/components/services-overview";
import { SERVICES } from "@/constants/services";

/** Content of the navbar's Services panel. The first filter (no category) shows everything. */
export const SERVICES_MENU: ServicesMenuContent = {
  filters: [
    { label: "Featured" },
    { label: "Face", category: "face" },
    { label: "Body", category: "body" },
    { label: "Hair", category: "hair" },
  ],
  services: SERVICES,
  action: { label: "View all treatments", href: "/services" },
};

/** Content of the /services page: same filters and treatments as the menu. */
export const SERVICES_OVERVIEW: ServicesOverviewProps = {
  heading: "our services",
  intro:
    "Non-surgical treatments for skin, body and hair, each one planned around a consultation rather than a trend. Choose a category, or browse them all.",
  filters: SERVICES_MENU.filters,
  services: SERVICES,
};
