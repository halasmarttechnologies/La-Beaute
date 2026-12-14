import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { MOLE_REMOVAL_PAGE } from "@/constants/services/mole-removal";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["mole-removal"],
  path: "/services/mole-removal",
});

/** /services/mole-removal: content in `constants/services/mole-removal.ts`, layout in `ServicePage`. */
export default function MoleRemovalPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: MOLE_REMOVAL_PAGE.service.name, path: "/services/mole-removal" },
          ],
          serviceNode(MOLE_REMOVAL_PAGE.service, SERVICE_SEO["mole-removal"].description),
        )}
      />
      <ServicePage {...MOLE_REMOVAL_PAGE} />
    </>
  );
}
