import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { STRETCH_MARK_TREATMENT_PAGE } from "@/constants/services/stretch-mark-treatment";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["stretch-mark-treatment"],
  path: "/services/stretch-mark-treatment",
});

/** /services/stretch-mark-treatment: content in `constants/services/stretch-mark-treatment.ts`, layout in `ServicePage`. */
export default function StretchMarkTreatmentPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            {
              name: STRETCH_MARK_TREATMENT_PAGE.service.name,
              path: "/services/stretch-mark-treatment",
            },
          ],
          serviceNode(
            STRETCH_MARK_TREATMENT_PAGE.service,
            SERVICE_SEO["stretch-mark-treatment"].description,
          ),
        )}
      />
      <ServicePage {...STRETCH_MARK_TREATMENT_PAGE} />
    </>
  );
}
