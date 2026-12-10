import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { DERMAL_FILLERS_PAGE } from "@/constants/services/dermal-fillers";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["dermal-fillers"],
  path: "/services/dermal-fillers",
});

/** /services/dermal-fillers: content in `constants/services/dermal-fillers.ts`, layout in `ServicePage`. */
export default function DermalFillersPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: DERMAL_FILLERS_PAGE.service.name, path: "/services/dermal-fillers" },
          ],
          serviceNode(DERMAL_FILLERS_PAGE.service, SERVICE_SEO["dermal-fillers"].description),
        )}
      />
      <ServicePage {...DERMAL_FILLERS_PAGE} />
    </>
  );
}
