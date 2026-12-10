import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { HYDRAFACIAL_PAGE } from "@/constants/services/hydrafacial";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["hydrafacial"],
  path: "/services/hydrafacial",
});

/** /services/hydrafacial: content in `constants/services/hydrafacial.ts`, layout in `ServicePage`. */
export default function HydrafacialPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: HYDRAFACIAL_PAGE.service.name, path: "/services/hydrafacial" },
          ],
          serviceNode(HYDRAFACIAL_PAGE.service, SERVICE_SEO["hydrafacial"].description),
        )}
      />
      <ServicePage {...HYDRAFACIAL_PAGE} />
    </>
  );
}
