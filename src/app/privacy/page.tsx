import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PrivacyPage";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("en").privacyMetaTitle,
  description: getDictionary("en").privacyMetaDescription,
};

export default function Page() {
  const t = getDictionary("en");
  return <PrivacyPage locale="en" t={t} />;
}
