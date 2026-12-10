import type { Metadata } from "next";
import Hub from "./Hub";

export const metadata: Metadata = {
  title: "Hub · OrganisedMindsOS",
  // Internal page: keep it out of search engines.
  robots: { index: false, follow: false },
};

export default function HubPage() {
  return <Hub />;
}
