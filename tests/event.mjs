// Run from project root after npm run build. No connection to production storage.
import { strict as assert } from "node:assert"
import { spawn } from "node:child_process"
import { mkdtemp, rm, readFile, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { randomUUID } from "node:crypto"
import { setTimeout as wait } from "node:timers/promises"
import sharp from "sharp"

const root=await mkdtemp(path.join(tmpdir(),"beat-test-"))
const secret=randomUUID()
const headers={Authorization:"Bearer "+secret}
let proc,base
async function start(port,extra={}) {
  base="http://127.0.0.1:"+port+"/api/event"
  proc=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{
    stdio:"inherit",env:{...process.env,POLA_DATA_DIR:root,POLA_EVENT_ADMIN:secret,VERCEL:"",VERCEL_ENV:"",
    BLOB_READ_WRITE_TOKEN:"",BLOB_STORE_ID:"",POLA_EVENT_ID:"",...extra}})
  for(let i=0;i<50;i++){
    if(proc.exitCode!==null) throw Error("server exit")
    try {if ((await fetch(base)).ok) return} catch {}
    await wait(200)
  }
  throw Error("server did not start")
}
const get=()=>fetch(base).then(r=>r.json())
const review=(action,id)=>fetch(base+"/review",{method:"POST",headers,body:JSON.stringify({action,id})})
const entries=async()=> (await (await fetch(base+"/review",{headers})).json()).entries
const submit=async(code,score,seed,id="practice")=>{
  const body=new FormData()
  const bytes=seed<0?Buffer.from("invalid"):await sharp({create:{width:320,height:580,channels:3,background:{r:seed*15,g:210,b:50}}}).png().toBuffer()
  body.set("proof",new Blob([bytes],{type:"image/png"}),"sample.png")
  for(const [k,v] of Object.entries({code,score,version:"1.0.2",player:"new",consent:"yes"})) body.set(k,String(v))
  return fetch(base,{method:"POST",headers:{"x-pola-event":id},body})
}
const live={POLA_EVENT_ID:"pilot",POLA_EVENT_START:new Date(Date.now()-60000).toISOString(),
  POLA_DEV_SCORES:"510,290,350,200,400",POLA_CREATOR_SCORES:"350,351,105",POLA_CREATOR_NAME:"Demo"}
try {
  await start(3611)
  assert.equal((await get()).practice,true)
  assert.equal((await fetch(base+"/review")).status,401)
  assert.equal((await submit("AAAA2222",350,-1)).status,400)
  assert.equal((await submit("AAAA2222",350,1)).status,201)
  assert.equal((await get()).count,0)
  assert.equal((await submit("AAAA2222",349,2)).status,409)
  assert.equal((await submit("BBBB2222",450,1)).status,409)
  const results=await Promise.all(["AAAA","BBBB","CCCC","DDDD","EEEE"].map((c,i)=>submit(c+"2222",401+i,3+i)))
  assert.deepEqual(results.map(r=>r.status),[201,201,201,201,201])
  const b=await get()
  assert.deepEqual([b.count,b.players,b.improved,b.verified],[5,5,1,0])
  assert(!JSON.stringify(b).match(/proof|who|AAAA|entries/))
  const rows=await entries()
  const id=rows.find(e=>e.score===401).id
  assert.equal((await fetch(base+"/review?id="+id)).status,401)
  const img=await fetch(base+"/review?id="+id,{headers})
  assert.equal(img.headers.get("content-type"),"image/webp")
  assert((await img.arrayBuffer()).byteLength>100)
  assert.equal((await review("approved",id)).status,200)
  assert.equal((await get()).verified,1)
  assert.equal((await review("rejected",id)).status,200)
  assert.deepEqual([(await get()).count,(await get()).players,(await get()).improved],[4,5,0])
  console.log("PASS practice, proof, auth, tie, retry, duplicate, 5 simultaneous uploads, rollback")
  proc.kill()
  await start(3612)
  assert.equal((await get()).count,4)
  proc.kill()
  await start(3613,live)
  assert.deepEqual([(await get()).target,(await get()).count,(await get()).players],[350,1,0])
  assert.equal((await submit("AAAA2222",355,8,"pilot")).status,201)
  assert.equal((await get()).count,1)
  const run=(await entries())[0]
  assert.equal((await review("approved",run.id)).status,200)
  assert.equal((await get()).count,2)
  assert.equal((await review("finalize")).status,409)
  proc.kill()
  await start(3614,{...live,POLA_EVENT_START:new Date(Date.now()-73*3600000).toISOString()})
  assert.equal((await submit("BBBB2222",357,9,"pilot")).status,409)
  assert.equal((await review("finalize")).status,200)
  assert.equal((await review("rejected",run.id)).status,409)
  const file=path.join(root,"beat","local","live","pilot","scores.json")
  const ledger=JSON.parse(await readFile(file,"utf8"))
  ledger.closed-=8*86400000
  await writeFile(file,JSON.stringify(ledger))
  assert.equal((await (await review("cleanup")).json()).removed,1)
  assert.equal((await fetch(base+"/review?id="+run.id,{headers})).status,404)
  assert.equal((await get()).count,2)
  console.log("PASS restart, isolation, median, host, moderation, 72h cutoff, final lock, retention")
} finally {
  proc?.kill()
  await rm(root,{recursive:true,force:true})
}
