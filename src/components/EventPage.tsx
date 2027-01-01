"use client"

import { useEffect, useState, useRef, type FormEvent } from "react"
import Link from "next/link"
import { Play } from "./RushLanding"
import { homePath, privacyPath, type Locale } from "@/lib/i18n"
import type { Board } from "@/lib/beat"

function newCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  return Array.from(crypto.getRandomValues(new Uint8Array(8)), n => chars[n%32]).join("")
}

function saveCode(id:string,code:string) {
  try { localStorage.setItem("pr02:"+id,code) } catch { /* Private browsing */ }
}

async function prepare(file: File) {
  if (!["image/jpeg","image/webp","image/png"].includes(file.type) || file.size > 16000000) throw Error("image")
  if (file.size < 3800000) return file
  const bitmap = await createImageBitmap(file)
  const ratio = Math.min(1,2560/Math.max(bitmap.width,bitmap.height))
  const canvas=document.createElement("canvas")
  canvas.width = bitmap.width*ratio
  canvas.height = bitmap.height*ratio
  canvas.getContext("2d")!.drawImage(bitmap,0,0,canvas.width,canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/jpeg",0.93))
  if (!blob || blob.size > 3800000) throw Error("large")
  return blob
}

export function EventPage({locale}:{locale: Locale}) {
  const ko = locale==="ko"
  const t = (a:string,b:string)=>ko?a:b
  const [board,setBoard]=useState<Board>()
  const [offline,setOffline]=useState(false)
  const [code,setCode]=useState("")
  const [file,setFile]=useState<File>()
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState("")
  const [result,setResult]=useState("")
  const revision=useRef(0)
  useEffect(()=>{
    let alive=true
    let previous=""
    async function refresh() {
      if (document.hidden) return
      const current=++revision.current
      try {
        const res=await fetch("/api/event",{cache:"no-store"})
        if (!res.ok) throw Error()
        const data: Board=await res.json()
        if (!alive || current!==revision.current) return
        if (previous!==data.id) {
          previous=data.id
          let saved=""
          try { saved=localStorage.getItem("pr02:"+data.id)||"" } catch {}
          const value=saved || newCode()
          setCode(value)
          saveCode(data.id,value)
          setResult("")
        }
        setOffline(false)
        setBoard(data)
      } catch { if (alive && current===revision.current) setOffline(true) }
    }
    refresh()
    const timer=setInterval(refresh,30000)
    document.addEventListener("visibilitychange",refresh)
    return ()=>{alive=false;clearInterval(timer);document.removeEventListener("visibilitychange",refresh)}
  },[])
  const target=board?.target||0
  const count=board?.count||0
  const goal=count>=3 ? 5 : 3
  const active=board?.phase==="open"
  const waiting=!board || board.phase==="waiting"
  const date=(v:number)=>new Intl.DateTimeFormat(ko?"ko-KR":"en-US",{timeZone:"Asia/Seoul",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(v)+" KST"
  const errors:Record<string,string>={
    invalid:t("점수와 버전, 참가 코드, 동의 여부를 확인해 주세요.","Check your score, version, code and consent."),
    lower:t("이미 같은 점수나 더 높은 기록이 있어요. 최고점을 갱신하면 다시 제출해 주세요.","You already have an equal or better score. Come back with a new best."),
    duplicate:t("이미 접수된 캡처예요. 새 기록의 결과 화면을 올려 주세요.","This screenshot was already submitted. Try a new run."),
    closed:t("접수 기간이 끝났어요.","Submissions are closed."),
    image:t("결과 화면을 PNG, JPG 또는 WebP로 올려 주세요. 최대 16MB, 짧은 변 240px 이상이에요.","Use a PNG, JPG or WebP under 16 MB, at least 240 px on each side."),
    large:t("파일이 너무 커요. 크기를 줄여 주세요.","Please use a smaller screenshot."),
    reload:t("경기가 바뀌었어요. 새로고침해 주세요.","The event changed. Please reload."),
    full:t("접수 한도에 도달했어요. 운영자에게 문의해 주세요.","The submission limit has been reached. Contact the organizer.")
  }
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!file || !board || busy) return
    const form=e.currentTarget
    setBusy(true); setError(""); setResult("")
    try {
      const body=new FormData(form)
      body.set("proof",await prepare(file),"run")
      const res=await fetch("/api/event",{method:"POST",body,headers:{"x-pola-event":board.id}})
      const data=await res.json()
      if (!res.ok) throw Error(data.error)
      revision.current++
      saveCode(board.id,String(body.get("code")))
      setBoard(data.board);setOffline(false)
      setResult(t(data.score+"점 접수 완료 · 접수번호 "+data.receipt+". 검수 후 확정돼요.",data.score+" points received · Receipt "+data.receipt+". Pending review."))
      setFile(undefined)
      for(const key of ["proof","score"]) (form.elements.namedItem(key) as HTMLInputElement).value=""
    } catch (err) {
      setError(errors[(err as Error).message] || t("제출을 확인하지 못했어요. 연결을 확인하고 다시 시도해 주세요.","Couldn’t confirm your submission. Check your connection and retry."))
    } finally {setBusy(false)}
  }
  const status=!board?t("불러오는 중","Loading"):board.practice?t("연습 경기","Practice"):({
    waiting:t("공개 예정","Coming soon"),soon:t("시작 전","Upcoming"),open:t("진행 중","Open"),ended:t("검수 중","In review"),final:t("최종 결과","Final")
  })[board.phase]
  return <main className="rush beat" lang={locale}>
    <header className="rWidth rTop">
      <Link className="rLogo" href={homePath(locale)}>POLA <span>RUSH</span></Link>
      <Link className="rLanguage" href={ko?"/event":"/ko/event"} aria-label={t("Switch to English","한국어로 전환")}><span className={!ko?"current":""}>EN</span><span className={ko?"current":""}>KO</span></Link>
    </header>
    <section className="bHero">
      <div className="rWidth bStage">
        <div className="bPitch">
          <div className="bLabel"><i/>{status}<span>TEAM CHALLENGE</span></div>
          <h1>{t("개발자를","Beat the")} <em>{t("이겨라","Dev")}</em></h1>
          <p>{board?.name && <strong>{board.name} × </strong>}{t("우리 팀 3명이 개발자 점수를 넘으면 승리!","Three teammates beat the developer’s score and the whole team wins!")}</p>
          <small>{board?.practice?t("연습용 기준 점수예요. 본경기에는 반영되지 않아요.","Practice only. These scores won’t carry over."):waiting?t("72시간 동안 펼쳐지는 일반 모드 기록 대결","A 72-hour challenge in Normal mode"):board.phase==="soon"?date(board.start)+t(" 시작"," start"):date(board.end)+t(" 마감"," deadline")}</small>
          <div className="bActions">
            {active && <a className="bSubmit" href="#submit">{t("기록 제출하기","Submit score")} <span>↓</span></a>}
            <Play locale={locale} placement="event"/>
          </div>
        </div>
        <section className="bBoard" aria-label={t("공동 목표","Team goal")} aria-live="polite">
          <div className="bMetrics">
            <div>{t("개발자 점수","Dev score")}<strong className={target>9999?"longNum":""}>{waiting?"—":target.toLocaleString("en-US")}</strong></div>
            <div>{t("돌파 인원","Score beaten")}<strong>{count}<small> / {goal}</small></strong></div>
          </div>
          <div className="bSlots" aria-hidden>
            {Array.from({length:goal},(_,i)=><div key={i} className={i<count?"lit":""}>{i<count?"✓":"0"+(i+1)}</div>)}
          </div>
          <b>{waiting?t("세 자리를 함께 채워요","Fill all three slots"):count>=5?t("추가 목표까지 달성!","Bonus goal reached!"):count>=3?t("팀 승리! 다음 목표는 5명","Team wins! Next up, five."):board.phase==="final"?t("도전 종료 · 다음 기회에!","Challenge over. Rematch?"):t("승리까지 "+(3-count)+"명 더!","Just "+(3-count)+" more to win!")}</b>
          <div className="bStats"><span>{t("도전한 시청자","Players")} <b>{board?.players||0}{ko?"명":""}</b></span><span>{t("기록 갱신","Improved")} <b>{board?.improved||0}{ko?"명":""}</b></span></div>
          <small>{board?.practice?t("검수 전 포함 · 확정 "+board.verified+"명","Includes pending runs · "+board.verified+" confirmed"):t("검수 완료 기준","Verified scores only")} · {t("30초마다 갱신","Updates every 30s")}</small>
        </section>
      </div>
    </section>
    {offline && <p role="alert" className="rWidth bError">{t("집계 서버에 연결하지 못했어요. 30초 후 다시 시도해요.","Can’t reach the scoreboard. Retrying in 30 seconds.")}</p>}
    <div className="rWidth bBody">
      <aside>
        <h2>{t("이렇게 도전해요","How to play")}</h2>
        <ol>
          <li>{t("Android 일반 모드에서 플레이해요. 연습 모드와 아케이드는 제외돼요.","Play Normal mode on Android. Practice mode and Arcade don’t count.")}</li>
          <li>{t("게임이 끝나면 이번 판 점수가 보이도록 결과 화면을 캡처해요.","Capture the results screen showing this run’s score.")}</li>
          <li>{t("같은 참가 코드로 몇 번이든 도전하세요. 최고점 한 건만 인정해요.","Keep your code and try as often as you like. Only your best run counts.")}</li>
        </ol>
        <details><summary>{t("점수와 승패는 어떻게 정하나요?","How does scoring work?")}</summary>
          <p>{t("개발자가 연속 5판을 플레이한 뒤 가운데 순위의 점수를 기준으로 정해요. 동점은 제외하고, 기준보다 낮아도 도전자 수에 포함돼요.","Beat the median of five consecutive developer runs. Ties don’t win, but every valid player counts.")}</p>
          {board && board.developer.length>0 && <p>{t("개발자 5판","Dev runs")} · {board.developer.join(" / ")}</p>}
          <p>{t("유튜버는 첫 3판 중 최고점으로 한 자리를 채울 수 있어요. 유튜버가 실패해도 시청자 3명이 넘으면 승리해요. 3명 달성 후에는 5명에 도전해요.","The creator’s best of three can fill one slot. Three viewers can win on their own. After three, aim for five.")}</p>
          {board && board.creator.length>0 && <p>{board.name} · {board.creator.join(" / ")} · {board.host?t("돌파","Qualified"):t("미돌파","Not qualified")}</p>}
        </details>
      </aside>
      <section className="bForm" id="submit">
        <h2>{t("기록 제출","Submit your run")}</h2>
        {active ? <form onSubmit={submit}>
          <p>{t((target+1).toLocaleString("en-US")+"점부터 돌파! 그보다 낮아도 참여할 수 있어요.","Score "+(target+1).toLocaleString("en-US")+" or more to qualify. All scores are welcome.")}</p>
          <div className="bFields">
            <label>{t("이번 판 점수","Run score")}<input name="score" required inputMode="numeric" pattern="0|[1-9][0-9]{0,8}" maxLength={9} placeholder="0"/></label>
            <label>{t("앱 버전","App version")}<input name="version" required maxLength={28} placeholder={t("예) 1.0.8","e.g. 1.0.8")}/></label>
            <label>{t("참가 코드","Player code")}<input name="code" required minLength={8} maxLength={8} pattern="[A-Z2-9]{8}" autoComplete="off" value={code} onChange={e=>setCode(e.target.value.toUpperCase().trim())}/></label>
            <label>{t("플레이 경험","Player history")}<select name="player" defaultValue="unknown"><option value="unknown">{t("잘 모르겠어요","Not sure")}</option><option value="new">{t("이번에 처음","New player")}</option><option value="returning">{t("기존 유저","Returning player")}</option></select></label>
          </div>
          <small>{t("참가 코드는 이 브라우저에 저장돼요. 기기를 바꾸면 같은 코드를 입력해 주세요. 앱 버전은 Android 설정 → 앱 → Pola Rush에서 확인할 수 있어요.","Save this code to retry on another device. Find your version in Android Settings → Apps → Pola Rush.")}</small>
          <label className="bUpload"><strong>{file?"✓ "+file.name:t("＋ 결과 화면 첨부","＋ Attach results screen")}</strong>
            <small>{t("알림과 개인정보는 가려 주세요.","Hide notifications and personal details.")} · JPG, PNG, WebP ≤ 16 MB</small>
            <input aria-label={t("결과 화면","Results screenshot")} type="file" accept="image/png,image/jpeg,image/webp" name="proof" required onChange={e=>{setFile(e.target.files?.[0]);setResult("");setError("")}}/>
          </label>
          <label className="bConsent"><input type="checkbox" name="consent" value="yes" required/>
            <span>{t("점수 검수와 집계를 위해 입력 정보와 캡처를 비공개로 처리하는 데 동의해요. ","I agree to private processing of my submission for review and scoring. ")}
              {board.practice?t("연습 자료는 제출 7일 후부터 정리해요.","Practice records are cleared after seven days."):t("캡처는 결과 확정 7일 후부터 삭제해요. 익명 통계는 보관해요.","Screenshots are removed starting seven days after results are final. Anonymous statistics are retained.")}</span>
          </label>
          <button className="bSubmit" disabled={busy}>{busy?t("전송 중…","Sending…"):t("기록 제출하기","Submit score")} <span>→</span></button>
          {result && <p className="bSuccess" role="status">{result}</p>}
          {error && <p className="bError" role="alert">{error}</p>}
        </form>:<p>{waiting?t("경기가 열리면 여기서 기록을 제출할 수 있어요.","Submissions will open here."):board.phase==="soon"?date(board.start)+t("부터 참여할 수 있어요."," · Opens then."):t("접수가 마감됐어요. 함께해 주셔서 감사합니다!","Submissions have closed. Thanks for playing!")}</p>}
      </section>
    </div>
    <footer className="rWidth"><span>© Opolo · POLA RUSH</span><Link href={privacyPath(locale)}>{t("개인정보처리방침","Privacy policy")}</Link><a href="mailto:opolo021@gmail.com">{t("문의","Contact")}</a></footer>
  </main>
}
