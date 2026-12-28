import { RushLanding } from "@/components/RushLanding";
import { rushMeta } from "@/lib/rushMeta";
export const metadata = rushMeta("en");
export default function Page(){ return <RushLanding locale="en" />; }
