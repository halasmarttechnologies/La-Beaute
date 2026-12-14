import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { SKIN_TAG_REMOVAL_PAGE } from "@/constants/services/skin-tag-removal";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["skin-tag-removal"],
  path: "/services/skin-tag-removal",
});

/** /services/skin-tag-removal: content in `constants/services/skin-tag-removal.ts`, layout in `ServicePage`. */
export default function SkinTagRemovalPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: SKIN_TAG_REMOVAL_PAGE.service.name, path: "/services/skin-tag-removal" },
          ],
          serviceNode(SKIN_TAG_REMOVAL_PAGE.service, SERVICE_SEO["skin-tag-removal"].description),
        )}
      />
      <ServicePage {...SKIN_TAG_REMOVAL_PAGE} />
    </>
  );
}
