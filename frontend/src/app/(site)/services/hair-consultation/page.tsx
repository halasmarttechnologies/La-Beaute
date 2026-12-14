import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { HAIR_CONSULTATION_PAGE } from "@/constants/services/hair-consultation";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["hair-consultation"],
  path: "/services/hair-consultation",
});

/** /services/hair-consultation: content in `constants/services/hair-consultation.ts`, layout in `ServicePage`. */
export default function HairConsultationPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: HAIR_CONSULTATION_PAGE.service.name, path: "/services/hair-consultation" },
          ],
          serviceNode(HAIR_CONSULTATION_PAGE.service, SERVICE_SEO["hair-consultation"].description),
        )}
      />
      <ServicePage {...HAIR_CONSULTATION_PAGE} />
    </>
  );
}
