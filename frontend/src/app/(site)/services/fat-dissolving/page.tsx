import type { Metadata } from "next";

import { ServicePage } from "@/components/service-page";
import { FAT_DISSOLVING_PAGE } from "@/constants/services/fat-dissolving";
import { pageMetadata } from "@/config/metadata";
import { SERVICE_SEO } from "@/constants/seo";
import { StructuredData } from "@/components/structured-data";
import { HOME_CRUMB, pageGraph, serviceNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  ...SERVICE_SEO["fat-dissolving"],
  path: "/services/fat-dissolving",
});

/** /services/fat-dissolving: content in `constants/services/fat-dissolving.ts`, layout in `ServicePage`. */
export default function FatDissolvingPage() {
  return (
    <>
      <StructuredData
        data={pageGraph(
          [
            HOME_CRUMB,
            { name: "Services", path: "/services" },
            { name: FAT_DISSOLVING_PAGE.service.name, path: "/services/fat-dissolving" },
          ],
          serviceNode(FAT_DISSOLVING_PAGE.service, SERVICE_SEO["fat-dissolving"].description),
        )}
      />
      <ServicePage {...FAT_DISSOLVING_PAGE} />
    </>
  );
}
