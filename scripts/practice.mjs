// Local rehearsal only. No production storage or external network binding.
import { spawn } from "node:child_process"
import { randomBytes } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import os from "node:os"
import net from "node:net"
import { setTimeout as wait } from "node:timers/promises"
const folder=path.resolve(process.env.LOCALAPPDATA || os.homedir(),"PolaRush","EventPractice")
await mkdir(folder,{recursive:true})
const file=path.join(folder,"review-key.txt")
try { await writeFile(file,randomBytes(32).toString("hex"),{flag:"wx",mode:0o600}) }
catch (e) { if (e.code!=="EEXIST") throw e }
const key=(await readFile(file,"utf8")).trim()
const check=net.createServer()
await new Promise((resolve,reject)=>check.once("error",reject).listen(3217,"127.0.0.1",resolve))
await new Promise(resolve=>check.close(resolve))
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","3217"],{
  stdio:"inherit",env:{...process.env,VERCEL:"",VERCEL_ENV:"",BLOB_READ_WRITE_TOKEN:"",BLOB_STORE_ID:"",
  POLA_EVENT_ID:"",POLA_EVENT_ADMIN:key,POLA_DATA_DIR:folder}})
const base="http://127.0.0.1:3217"
const clean=async()=> {
  const result=await fetch(base+"/api/event/review",{method:"POST",headers:{Authorization:"Bearer "+key},
    body:JSON.stringify({action:"cleanup"})})
  if(!result.ok) throw Error("Local cleanup failed")
}
try {
  let ok=false
  for(let i=0;i<60 && server.exitCode===null;i++) {
    try { if ((await (await fetch(base+"/api/event")).json()).practice) {ok=true;break} } catch {}
    await wait(300)
  }
  if(!ok) throw Error("Practice server unavailable")
  await clean()
  console.log("KO  "+base+"/ko/event\nEN  "+base+"/event\nReview  "+base+"/event/review\nReview key file  "+file+"\nKeep this window open. Ctrl+C to stop.")
  if (process.platform==="win32" && !process.argv.includes("--check")) {
    spawn("rundll32.exe",["url.dll,FileProtocolHandler",base+"/ko/event"],{windowsHide:true})
  }
  if(process.argv.includes("--check")) server.kill()
  else setInterval(()=>clean().catch(()=>console.warn("Check practice cleanup")),24*3600000).unref()
} catch(e) { server.kill(); throw e }
