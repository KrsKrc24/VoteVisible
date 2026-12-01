import type { MetadataRoute } from "next";
import { allBills, isStateReleased } from "@/data/bills";

const SITE_URL = "https://www.votevisible.org";

// Read once at build time, like the bill pages themselves: a newly released
// state's bills are listed after the next deploy.
const RELEASED_BILL_IDS = allBills
  .filter((bill) => isStateReleased(bill.state))
  .map((bill) => bill.id);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/bills", "/take-action", "/about", "/privacy", "/terms"];
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...RELEASED_BILL_IDS.map((id) => ({ url: `${SITE_URL}/bills/${id}` })),
  ];
}
