import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getDictionary("ko").metaTitle,
  description: getDictionary("ko").metaDescription,
};

export default function Page() {
  const t = getDictionary("ko");
  return <HomePage locale="ko" t={t} />;
}
