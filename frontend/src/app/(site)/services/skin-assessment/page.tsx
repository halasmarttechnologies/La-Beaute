import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SKIN_ASSESSMENT_PAGE } from "@/constants/services/skin-assessment";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["skin-assessment"],
  path: "/services/skin-assessment",
});

/** /services/skin-assessment: content in `constants/services/skin-assessment.ts`, layout in `ServicePage`. */
export default function SkinAssessmentPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SKIN_ASSESSMENT_PAGE.service.name, path: "/services/skin-assessment" },
          ],
          serviceNode(SKIN_ASSESSMENT_PAGE.service, SERVICE_SEO["skin-assessment"].description),
        )}
      />
      <ServicePage {...SKIN_ASSESSMENT_PAGE} />
    </>
  );
}
