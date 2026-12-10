import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SKIN_PIGMENTATION_PAGE } from "@/constants/services/skin-pigmentation";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["skin-pigmentation"],
  path: "/services/skin-pigmentation",
});

/** /services/skin-pigmentation: content in `constants/services/skin-pigmentation.ts`, layout in `ServicePage`. */
export default function SkinPigmentationPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SKIN_PIGMENTATION_PAGE.service.name, path: "/services/skin-pigmentation" },
          ],
          serviceNode(SKIN_PIGMENTATION_PAGE.service, SERVICE_SEO["skin-pigmentation"].description),
        )}
      />
      <ServicePage {...SKIN_PIGMENTATION_PAGE} />
    </>
  );
}
