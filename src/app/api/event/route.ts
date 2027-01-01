import { randomUUID } from "node:crypto"
import sharp from "sharp"
import { report, type Entry } from "@/lib/beat"
import { EventError, game, snapshot, digest, upload, discard, change, failure, json } from "@/lib/eventStore"

export const dynamic = "force-dynamic"
export async function GET() {
  try {
    const g = game()
    return json(report(g,await snapshot(g)))
  } catch (e) { return failure(e) }
}

async function normalize(file:File) {
  try {
    const input = sharp(Buffer.from(await file.arrayBuffer()),{ limitInputPixels: 20000000,failOn:"error" })
    const meta = await input.metadata()
    if (!["jpeg","png","webp"].includes(meta.format) || (meta.pages || 1)>1 ||
        Math.min(meta.width,meta.height)<240) throw Error()
    return await input.rotate().resize({width:1440,height:2560,fit:"inside",withoutEnlargement:true}).webp({quality:87}).toBuffer()
  } catch { throw new EventError("image") }
}
export async function POST(r: Request) {
  try {
    const g = game()
    if (report(g,{entries:[]}).phase !== "open") throw new EventError("closed",409)
    if (r.headers.get("x-pola-event") !== g.id || r.headers.get("sec-fetch-site")==="cross-site") throw new EventError("reload",403)
    if (Number(r.headers.get("content-length") || Infinity) > 4000000) throw new EventError("large",413)
    const f = await r.formData().catch(()=>{throw new EventError("invalid")})
    const code = String(f.get("code")||"").toUpperCase().trim()
    const score = String(f.get("score")||"")
    const version = String(f.get("version")||"").trim()
    const player = f.get("player")
    const file = f.get("proof")
    if (!/^[A-Z2-9]{8}$/.test(code) || !/^(0|[1-9]\d{0,8})$/.test(score) ||
      !/^\d{1,4}(\.\d{1,4}){1,3}(\+\d{1,8})?$/.test(version) ||
      (player !== "new" && player !== "returning" && player !== "unknown") ||
      f.get("consent") !== "yes") throw new EventError("invalid")
    if (!(file instanceof File) || !file.size || file.size > 3800000) throw new EventError("image")
    const data = await normalize(file)
    const entry:Entry = {id:randomUUID(),who:digest(g.id+":"+code),score:Number(score),proof:digest(data),
      at:Date.now(),version,player,status:"pending"}
    const validate = (entries:Entry[]) => {
      if (entries.some(e=> e.proof===entry.proof && e.status!=="rejected")) throw new EventError("duplicate",409)
      if (entries.some(e=>e.who===entry.who && e.status!=="rejected" && e.score>=entry.score)) throw new EventError("lower",409)
      if (entries.length>=1000) throw new EventError("full",429)
    }
    validate((await snapshot(g)).entries)
    await upload(g,entry.id,data)
    try {
      const book = await change(g,b=>{
        if (b.closed || Date.now() >= g.end) throw new EventError("closed",409)
        validate(b.entries)
        b.entries.push(entry)
      })
      return json({board:report(g,book),receipt:entry.id.slice(0,8),score:entry.score},201)
    } catch (e) {
      if (e instanceof EventError && e.status < 500) await discard(g,entry.id)
      throw e
    }
  } catch (e) { return failure(e) }
}
