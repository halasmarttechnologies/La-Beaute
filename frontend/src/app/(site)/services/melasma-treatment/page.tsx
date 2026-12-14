import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { MELASMA_TREATMENT_PAGE } from "@/constants/services/melasma-treatment";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["melasma-treatment"],
  path: "/services/melasma-treatment",
});

/** /services/melasma-treatment: content in `constants/services/melasma-treatment.ts`, layout in `ServicePage`. */
export default function MelasmaTreatmentPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: MELASMA_TREATMENT_PAGE.service.name, path: "/services/melasma-treatment" },
          ],
          serviceNode(MELASMA_TREATMENT_PAGE.service, SERVICE_SEO["melasma-treatment"].description),
        )}
      />
      <ServicePage {...MELASMA_TREATMENT_PAGE} />
    </>
  );
}
