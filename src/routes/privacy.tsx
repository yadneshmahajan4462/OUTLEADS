import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy — Outleads", "How Outleads collects, uses and protects information."),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: "Information we collect", body: "[Placeholder: describe the information collected when someone books a call or contacts Outleads.]" },
        { heading: "How we use information", body: "[Placeholder: describe how that information is used.]" },
        { heading: "Sharing and disclosure", body: "[Placeholder: describe who information is shared with, and why.]" },
        { heading: "Data retention", body: "[Placeholder: describe how long information is kept.]" },
        { heading: "Your rights", body: "[Placeholder: describe the rights people have over their information and how to use them.]" },
        { heading: "Contact", body: "Questions about this policy: hello@outleads.com." },
      ]}
    />
  ),
});
