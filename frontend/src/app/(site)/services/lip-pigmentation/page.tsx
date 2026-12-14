import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { LIP_PIGMENTATION_PAGE } from "@/constants/services/lip-pigmentation";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["lip-pigmentation"],
  path: "/services/lip-pigmentation",
});

/** /services/lip-pigmentation: content in `constants/services/lip-pigmentation.ts`, layout in `ServicePage`. */
export default function LipPigmentationPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: LIP_PIGMENTATION_PAGE.service.name, path: "/services/lip-pigmentation" },
          ],
          serviceNode(LIP_PIGMENTATION_PAGE.service, SERVICE_SEO["lip-pigmentation"].description),
        )}
      />
      <ServicePage {...LIP_PIGMENTATION_PAGE} />
    </>
  );
}
