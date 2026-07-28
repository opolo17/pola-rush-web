import { HomePage } from "@/components/HomePage";
import { getDictionary } from "@/lib/i18n";

export default function Page() {
  const t = getDictionary("en");
  return <HomePage locale="en" t={t} />;
}
