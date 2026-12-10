import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { LASER_HAIR_REGROWTH_PAGE } from "@/constants/services/laser-hair-regrowth";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["laser-hair-regrowth"],
  path: "/services/laser-hair-regrowth",
});

/** /services/laser-hair-regrowth: content in `constants/services/laser-hair-regrowth.ts`, layout in `ServicePage`. */
export default function LaserHairRegrowthPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: LASER_HAIR_REGROWTH_PAGE.service.name, path: "/services/laser-hair-regrowth" },
          ],
          serviceNode(
            LASER_HAIR_REGROWTH_PAGE.service,
            SERVICE_SEO["laser-hair-regrowth"].description,
          ),
        )}
      />
      <ServicePage {...LASER_HAIR_REGROWTH_PAGE} />
    </>
  );
}
