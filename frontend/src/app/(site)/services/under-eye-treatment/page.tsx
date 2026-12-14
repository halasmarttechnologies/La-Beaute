import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { UNDER_EYE_TREATMENT_PAGE } from "@/constants/services/under-eye-treatment";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["under-eye-treatment"],
  path: "/services/under-eye-treatment",
});

/** /services/under-eye-treatment: content in `constants/services/under-eye-treatment.ts`, layout in `ServicePage`. */
export default function UnderEyeTreatmentPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: UNDER_EYE_TREATMENT_PAGE.service.name, path: "/services/under-eye-treatment" },
          ],
          serviceNode(
            UNDER_EYE_TREATMENT_PAGE.service,
            SERVICE_SEO["under-eye-treatment"].description,
          ),
        )}
      />
      <ServicePage {...UNDER_EYE_TREATMENT_PAGE} />
    </>
  );
}
