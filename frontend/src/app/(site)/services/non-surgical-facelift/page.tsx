import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { NON_SURGICAL_FACELIFT_PAGE } from "@/constants/services/non-surgical-facelift";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["non-surgical-facelift"],
  path: "/services/non-surgical-facelift",
});

/** /services/non-surgical-facelift: content in `constants/services/non-surgical-facelift.ts`, layout in `ServicePage`. */
export default function NonSurgicalFaceliftPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            {
              name: NON_SURGICAL_FACELIFT_PAGE.service.name,
              path: "/services/non-surgical-facelift",
            },
          ],
          serviceNode(
            NON_SURGICAL_FACELIFT_PAGE.service,
            SERVICE_SEO["non-surgical-facelift"].description,
          ),
        )}
      />
      <ServicePage {...NON_SURGICAL_FACELIFT_PAGE} />
    </>
  );
}
