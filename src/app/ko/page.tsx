import { RushLanding } from "@/components/RushLanding";
import { rushMeta } from "@/lib/rushMeta";
export const metadata = rushMeta("ko");
export default function Page(){ return <RushLanding locale="ko" />; }
