import { redirect } from "next/navigation";

export default function LegacyOpportunitySlugRedirect() {
  redirect("/opportunities");
}
