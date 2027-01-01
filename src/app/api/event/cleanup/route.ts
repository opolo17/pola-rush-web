import { requireKey, game, cleanup, failure, json } from "@/lib/eventStore"

export const dynamic = "force-dynamic"
export async function GET(r:Request) {
  try {
    requireKey(r,process.env.CRON_SECRET || "")
    return json({removed:await cleanup(game())})
  } catch (e) { return failure(e) }
}
