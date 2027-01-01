import { get, put, del, BlobPreconditionFailedError } from "@vercel/blob"
import { mkdir, open, readFile, rename, rm, writeFile } from "node:fs/promises"
import { randomUUID, createHash, timingSafeEqual } from "node:crypto"
import path from "node:path"
import { setTimeout as pause } from "node:timers/promises"
import type { Game, Ledger } from "./beat"

const env = process.env
const blob = Boolean(env.BLOB_READ_WRITE_TOKEN || env.BLOB_STORE_ID)
const local = !env.VERCEL && !blob
const base = path.resolve(env.POLA_DATA_DIR || ".event-data")
const day = 86400000
// Windows may briefly hold a sharing lock on a newly created or replaced file.
async function disk<T>(operation:()=>Promise<T>):Promise<T> {
  for (let n=0;;n++) {
    try { return await operation() }
    catch(e) {
      if (n>=8 || !["EBUSY","EPERM","EACCES"].includes((e as NodeJS.ErrnoException).code || "")) throw e
      await pause(12*(n+1))
    }
  }
}
export class EventError extends Error {
  constructor(reason: string, public status = 400) { super(reason) }
}
export const digest = (s: string | Buffer) => createHash("sha256").update(s).digest("hex")
export function requireKey(r: Request, key = env.POLA_EVENT_ADMIN || "") {
  if (key.length < 24 || !timingSafeEqual(Buffer.from(digest(r.headers.get("authorization") || "")), Buffer.from(digest("Bearer " + key)))) {
    throw new EventError("unauthorized", 401)
  }
}
export function game(): Game {
  const id = env.POLA_EVENT_ID || ""
  const start = Date.parse(env.POLA_EVENT_START || "")
  const scores = (s = "") => s ? s.split(",").map(Number) : []
  const developer = scores(env.POLA_DEV_SCORES)
  const creator = scores(env.POLA_CREATOR_SCORES)
  const name = env.POLA_CREATOR_NAME?.trim() || ""
  const valid = /^[a-z0-9-]{3,40}$/.test(id) && start > 0 && name && developer.length === 5 && creator.length === 3 &&
    [...developer, ...creator].every(x => Number.isSafeInteger(x) && x >= 0 && x <= 999999999) &&
    (env.POLA_EVENT_ADMIN?.length || 0) >= 24 && (local || (blob && (env.CRON_SECRET?.length || 0) >= 24))
  if (valid) return { id, start, end: start + 3*day, developer, creator, name,
    target: [...developer].sort((a,b) => a-b)[2], practice: false }
  if (!id && env.VERCEL_ENV !== "production" && (local || (blob && env.POLA_EVENT_ADMIN && env.CRON_SECRET))) {
    return { id: "practice", practice: true, target: 350, developer: [], creator: [], name: "", start: 1, end: 8640000000000000 }
  }
  return { id: "waiting", practice: false, target: 0, developer: [], creator: [], name: "", start: 0, end: 0 }
}

function prefix(g: Game) {
  return ["beat", local ? "local" : env.VERCEL_ENV || "development", g.practice ? "practice" : "live", g.id].join("/")
}
async function read(key: string) {
  if (local) {
    try { return { data: await disk(()=>readFile(path.join(base,key))), etag: "" } }
    catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return null; throw e }
  }
  const res = await get(key,{access:"private",useCache:false})
  if (!res) return null
  if (res.statusCode !== 200) throw new EventError("storage",503)
  return { data:Buffer.from(await new Response(res.stream).arrayBuffer()), etag:res.blob.etag }
}
async function save(key: string, body: Buffer, type: string, etag?: string) {
  if (local) {
    const dest = path.join(base,key)
    await disk(()=>mkdir(path.dirname(dest),{recursive:true}))
    const tmp = dest + "." + randomUUID()
    await disk(()=>writeFile(tmp,body,{flag:"wx"}))
    return disk(()=>rename(tmp,dest))
  }
  await put(key,body,{access:"private", contentType:type, addRandomSuffix:false,
    allowOverwrite:Boolean(etag), ...(etag ? {ifMatch:etag} : {})})
}
async function remove(key:string) {
  if (local) await disk(()=>rm(path.join(base,key),{force:true}))
  else await del(key)
}
const image = (g:Game,id:string) => prefix(g)+"/proof/"+id+".webp"
export const proof = (g:Game,id:string) => read(image(g,id))
export const upload = (g:Game,id:string,data:Buffer) => save(image(g,id),data,"image/webp")
export const discard = (g:Game,id:string) => remove(image(g,id))
async function load(g: Game) {
  const file = g.start && await read(prefix(g)+"/scores.json")
  const book: Ledger = file ? JSON.parse(file.data.toString()) : {entries:[]}
  return { book, etag:file ? file.etag : undefined }
}
export async function snapshot(g:Game) { return (await load(g)).book }

// Serialize local writers across Next workers. On Blob retry only conflicting revisions.
export async function change(g: Game, update: (b:Ledger) => void) {
  if (!g.start) throw new EventError("closed",409)
  const key = prefix(g)+"/scores.json"
  const lock = path.join(base,key+".lock")
  if (local) await disk(()=>mkdir(path.dirname(lock), {recursive:true}))
  for (let i=0; i<(local?80:16); i++) {
    if (i) await pause(20 + Math.random()*60)
    if (local) {
      try { await (await disk(()=>open(lock,"wx"))).close() }
      catch (e) { if ((e as NodeJS.ErrnoException).code === "EEXIST") continue; throw e }
    }
    try {
      const {book,etag} = await load(g)
      update(book)
      try { await save(key,Buffer.from(JSON.stringify(book)),"application/json",etag) }
      catch (e) {
        if (!local && (e instanceof BlobPreconditionFailedError || (!etag && (await load(g)).etag))) continue
        throw e
      }
      return book
    } finally { if (local) await disk(()=>rm(lock,{force:true})) }
  }
  throw new EventError("busy",503)
}

export async function cleanup(g: Game) {
  const book = await snapshot(g)
  const until = Date.now() - 7*day
  const due = book.entries.filter(e => e.proof && (g.practice ? e.at < until : book.closed && book.closed < until))
  if (!due.length) return 0
  for (let i=0; i<due.length; i+=10) await Promise.all(due.slice(i,i+10).map(e => discard(g,e.id)))
  const ids = new Set(due.map(e=>e.id))
  await change(g, b => {
    if (g.practice) b.entries = b.entries.filter(e=>!ids.has(e.id))
    else for (const e of b.entries) if (ids.has(e.id)) e.proof = ""
  })
  return due.length
}

export function json(data:unknown, status=200) {
  return Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}})
}
export function failure(e:unknown) {
  if (e instanceof EventError) return json({error:e.message}, e.status)
  console.error("Event persistence failure",e instanceof Error ? e.name : "unknown",(e as NodeJS.ErrnoException)?.code,(e as NodeJS.ErrnoException)?.syscall)
  return json({error:"storage"},503)
}
