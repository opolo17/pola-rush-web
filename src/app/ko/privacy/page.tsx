import type { Metadata } from "next";
import { PrivacyPage } from "@/components/PrivacyPage";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("ko").privacyMetaTitle,
  description: getDictionary("ko").privacyMetaDescription,
};

export default function Page() {
  const t = getDictionary("ko");
  return <PrivacyPage locale="ko" t={t} />;
}
