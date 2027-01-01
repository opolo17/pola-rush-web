import { requireKey, snapshot, game, change, proof, json, failure, EventError, cleanup } from "@/lib/eventStore"
import { report } from "@/lib/beat"

export const dynamic = "force-dynamic"
export async function GET(r:Request) {
  try {
    requireKey(r)
    const g = game()
    const book = await snapshot(g)
    const id = new URL(r.url).searchParams.get("id")
    if (id) {
      if (!book.entries.some(e=>e.id===id && e.proof)) throw new EventError("missing",404)
      const file = await proof(g,id)
      if (!file) throw new EventError("missing",404)
      return new Response(new Uint8Array(file.data),{headers:{"Content-Type":"image/webp","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}})
    }
    return json({board:report(g,book),entries:book.entries.map(e=>({...e,proof:e.proof?"available":"",who:e.who.slice(0,12)}))})
  } catch(e) { return failure(e) }
}
export async function POST(r:Request) {
  try {
    requireKey(r)
    const g=game()
    const {id,action}=await r.json()
    if (action==="cleanup") return json({removed:await cleanup(g)})
    const book = await change(g,b=>{
      if (b.closed) throw new EventError("closed",409)
      if (action==="finalize") {
        if (Date.now()<g.end || b.entries.some(e=>e.status==="pending")) throw new EventError("pending",409)
        b.closed=Date.now()
        return
      }
      const e=b.entries.find(e=>e.id===id)
      if (!e || !["approved","rejected","pending"].includes(action)) throw new EventError("invalid")
      e.status=action
    })
    return json(report(g,book))
  } catch(e) { return failure(e) }
}
