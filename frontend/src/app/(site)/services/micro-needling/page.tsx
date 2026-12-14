import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { MICRO_NEEDLING_PAGE } from "@/constants/services/micro-needling";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["micro-needling"],
  path: "/services/micro-needling",
});

/** /services/micro-needling: content in `constants/services/micro-needling.ts`, layout in `ServicePage`. */
export default function MicroNeedlingPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: MICRO_NEEDLING_PAGE.service.name, path: "/services/micro-needling" },
          ],
          serviceNode(MICRO_NEEDLING_PAGE.service, SERVICE_SEO["micro-needling"].description),
        )}
      />
      <ServicePage {...MICRO_NEEDLING_PAGE} />
    </>
  );
}
