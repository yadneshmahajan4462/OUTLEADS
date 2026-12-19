import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms — Outleads", "The terms that apply to using the Outleads website and services."),
  component: () => (
    <LegalPage
      title="Terms"
      sections={[
        { heading: "Using this website", body: "[Placeholder: describe the rules for using this website.]" },
        { heading: "Our services", body: "[Placeholder: describe the services Outleads provides.]" },
        { heading: "Fees and payment", body: "[Placeholder: describe fees and how payment works.]" },
        { heading: "Limitation of liability", body: "[Placeholder: describe the limits of Outleads' liability.]" },
        { heading: "Changes to these terms", body: "[Placeholder: describe how and when these terms may change.]" },
        { heading: "Contact", body: "Questions about these terms: hello@outleads.com." },
      ]}
    />
  ),
});
