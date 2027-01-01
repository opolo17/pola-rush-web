"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import type { Board, Entry } from "@/lib/beat"
import "@/app/event.css"

export default function Review() {
  const [key,setKey]=useState("")
  const [data,setData]=useState<{board:Board,entries:Entry[]}>()
  const [preview,setPreview]=useState<{id:string,url:string}>()
  const [msg,setMsg]=useState("")
  const [busy,setBusy]=useState(false)
  useEffect(()=>()=>{if(preview) URL.revokeObjectURL(preview.url)},[preview])
  async function run(action:string,id="") {
    if (busy) return
    if (action==="finalize" && !confirm("결과 확정 후에는 수정할 수 없습니다. 확정할까요?")) return
    setBusy(true); setMsg("")
    const headers={Authorization:"Bearer "+key,"Content-Type":"application/json"}
    const api="/api/event/review"
    try {
      if (action==="image") {
        const r=await fetch(api+"?id="+encodeURIComponent(id),{headers})
        if (!r.ok) throw Error()
        setPreview({id,url:URL.createObjectURL(await r.blob())})
        return
      }
      if (action!=="load") {
        const r=await fetch(api,{headers,method:"POST",body:JSON.stringify({action,id})})
        if (!r.ok) throw Error()
        if (action==="cleanup") setMsg("보관 기한이 지난 자료 "+(await r.json()).removed+"건 삭제")
      }
      const r=await fetch(api,{headers,cache:"no-store"})
      if (!r.ok) throw Error()
      setData(await r.json())
      setPreview(undefined)
    } catch { setMsg("처리할 수 없어요. 인증키와 접수 상태를 확인하고 새로고침해 주세요.") }
    finally {setBusy(false)}
  }
  return <main className="rush beat" lang="ko"><section className="rWidth bReview">
    <h1>POLA RUSH · 기록 검수</h1>
    {!data ? <form onSubmit={e=>{e.preventDefault();run("load")}}>
      <label>검수용 키<input type="password" autoComplete="off" required value={key} onChange={e=>setKey(e.target.value)}/></label>
      <button disabled={busy}>검수 시작</button>
    </form>:<>
      <p>{data.board.id} · 기준 {data.board.target}점 · 확정 {data.board.verified}명 · 대기 {data.entries.filter(e=>e.status==="pending").length}건</p>
      <button onClick={()=>run("load")}>새로고침</button>
      <button onClick={()=>run("cleanup")}>기한 지난 캡처 삭제</button>
      {data.board.phase==="ended" && !data.entries.some(e=>e.status==="pending") && <button onClick={()=>run("finalize")}>결과 확정</button>}
      <button onClick={()=>{setKey("");setPreview(undefined);setData(undefined)}}>나가기</button>
      <p>일반 모드의 이번 판 점수와 제출값이 일치하는지 확인하세요. 같은 참가자는 가장 높은 승인 점수 한 건만 반영됩니다.</p>
      {[...data.entries].reverse().map(e=><article key={e.id}>
        <p><b>{e.score}점 · {({pending:"대기",approved:"승인",rejected:"반려"})[e.status]}</b> · 접수 {e.id.slice(0,8)} · 참가자 {e.who}</p>
        <small>{new Date(e.at).toLocaleString("ko-KR",{timeZone:"Asia/Seoul"})} KST · v{e.version} · {e.player}</small>
        {e.proof && <button onClick={()=>run("image",e.id)}>캡처 보기</button>}
        {preview?.id===e.id && <Image src={preview.url} unoptimized width={420} height={800} alt="비공개 점수 인증 화면"/>}
        {!data.board.closed && <div>
          {preview?.id===e.id && <button disabled={busy} onClick={()=>run("approved",e.id)}>승인</button>}
          <button disabled={busy} onClick={()=>run("rejected",e.id)}>반려</button>
          {e.status!=="pending" && <button disabled={busy} onClick={()=>run("pending",e.id)}>검수 대기로</button>}
        </div>}
      </article>)}
    </>}
    <p role="status">{msg}</p>
  </section></main>
}
