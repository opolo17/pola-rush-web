"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { homePath, otherLocale, privacyPath, type Locale } from "@/lib/i18n";

const store = "https://play.google.com/store/apps/details?id=com.polarush.pola_rush";


export function Play({ locale, placement }: {locale: Locale; placement: string}) {
  return <a className="playBtn" href={store + "&hl=" + locale + "&utm_source=website&utm_campaign=arcade_" + locale + "&utm_content=" + placement}>
    <svg width="27" height="30" viewBox="0 0 28 30" aria-hidden="true">
      <path fill="#00bfff" d="M2 2L15 15 2 28Z"/><path fill="#00dc91" d="M3 1L20 10 15 15Z"/>
      <path fill="#ffbc13" d="M20 10L27 14Q28 15 27 16L20 20 15 15Z"/><path fill="#ff3654" d="M3 29L15 15 20 20Z"/>
    </svg>
    {locale==="ko"?"Google Play에서 받기":"Get it on Google Play"}
  </a>;
}

export function RushLanding({locale}: {locale: Locale}) {
  const ko = locale === "ko";
  const rail = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [active,setActive] = useState(0);
  const [held,setHeld] = useState(false);
  const captions = ko ? ["누르면 S, 떼면 N","벽을 피해 오래 버텨!","움직이는 벽 사이로","25개 코스에 도전","한 번에 별 3개","별 75개 모으면?","내 맘대로 꾸미기"] :
    ["Hold or wait?","Dodge & survive","Dodge moving walls","25 courses to master","A perfect run","75 stars for POKER","Pick your theme"];
  const shot = (i:number) => "/shots/"+locale+"-0"+(i+1)+".webp";
  function show(i:number) {
    setActive((i+7)%7);
    if (!modal.current?.open) modal.current?.showModal();
  }
  function arrows(large=false) {
    return <div className="directions">{[-1,1].map(d=>
      <button key={d} type="button" aria-label={d<0?(ko?"이전 화면":"Previous screenshot"):(ko?"다음 화면":"Next screenshot")}
       onClick={()=>{
         if(large) return show(active+d);
         const el=rail.current;
         if(el) {
           const end=el.scrollWidth-el.clientWidth;
           const step=el.children[1].getBoundingClientRect().x-el.children[0].getBoundingClientRect().x;
           el.scrollTo({left:d>0 && el.scrollLeft>=end-2 ? 0 : d<0 && el.scrollLeft<2 ? end : el.scrollLeft+d*step});
         }
       }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{transform:d<0?"rotate(180deg)":undefined}}><path d="M3 12h17m-7-7 7 7-7 7"/></svg></button>)}</div>
  }
  const goals=ko?["스테이지 완주하기","조각 3개 모두 획득하기","한 번도 충돌하지 않고 완주하기"]:["Complete the course","Collect all three shards","Finish without a single collision"];
  return <main className="rush" lang={locale}>
    <header className="rWidth rTop">
      <a href="#start" className="rLogo">POLA <span>RUSH</span></a>
      <nav><a href="#modes">{ko?"게임 소개":"How to play"}</a><a href="#screens">{ko?"게임 화면":"Screenshots"}</a><Link href={ko?"/ko/event":"/event"}>{ko?"이벤트":"Challenge"}</Link></nav>
      <Link className="rLanguage" href={homePath(otherLocale(locale))} hrefLang={ko?"en":"ko"} aria-label={ko?"Switch to English":"한국어로 전환"}><span className={!ko?"current":""}>EN</span><span className={ko?"current":""}>KO</span></Link>
    </header>
    <section id="start" className="rHero">
      <div className="rWidth rIntro">
        <div className="rCopy">
          <h1>POLA <span>RUSH</span></h1>
          <h2>{ko?"누르면 ":"Hold for "}<b>S</b>{ko?", 떼면 ":". Release for "}<em>N</em>{!ko&&"."}</h2>
          <p>{ko?"자석의 힘으로 장애물을 피하고, 25개의 스테이지에 도전하세요.":"Dodge obstacles and master 25 magnetic challenges!"}</p>
          <Play locale={locale} placement="hero"/>
        </div>
        <div className="rArtwork" aria-hidden="true"><Image src="/poles.webp" alt="" width={900} height={610} unoptimized priority /></div>
      </div>
    </section>
    <Link className="rWidth beatBanner" href={ko?"/ko/event":"/event"}>
      <span>TEAM CHALLENGE</span><strong>{ko?"개발자를 이겨라":"Beat the Dev"}</strong>
      <b>{ko?"이벤트 보기":"View event"} →</b>
    </Link>

    <section className="rWidth gallery" id="screens">
      <div className="rHeading"><h2>{ko?"게임 화면":"In the game"}</h2>{arrows()}</div>
      <div className="rRail" ref={rail}>{captions.map((text,i)=>
        <button key={text} type="button" onClick={()=>show(i)} aria-label={(ko?"확대 보기 · ":"Enlarge · ")+text}>
          <Image unoptimized src={shot(i)} alt={text} width={864} height={1536} loading={i<3?"eager":"lazy"}/>
        </button>)}</div>
      <dialog aria-label={ko?"게임 화면 크게 보기":"Screenshot viewer"} ref={modal} onKeyDown={e=>{if(e.key==="ArrowRight")show(active+1);if(e.key==="ArrowLeft")show(active-1)}} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
        <div><Image unoptimized src={shot(active)} width={864} height={1536} alt={captions[active]}/>
        <div className="rModalBar"><span aria-live="polite">{active+1} / 7</span>{arrows(true)}<button type="button" onClick={()=>modal.current?.close()}>{ko?"닫기":"Close"}</button></div></div>
      </dialog>
    </section>
    <section id="modes" className="rWidth rModes">
      <div className="rLearn"><div>
        <h2>{ko?"단순한 조작, 결코 쉽지 않은 도전.":"Easy to learn. Hard to master."}</h2>
        <p>{ko?"POLA RUSH는 자석의 인력과 척력을 이용해 장애물을 피하는 아케이드 게임입니다.":"POLA RUSH is a fast-paced arcade game where magnetism is your greatest weapon."}</p>
        <p>{ko?"순간의 판단으로 극성을 바꾸고, 아슬아슬하게 장애물 사이를 통과하세요. 손을 떼는 타이밍 하나로 모든 것이 달라집니다.":"Use attraction and repulsion to weave through obstacles, squeeze through tight gaps, and pull off impossibly close calls. A split second can make all the difference."}</p>
      </div>
      <div className="rDemo">
        <button className={held?"pole south":"pole"} aria-label={ko?"길게 눌러 극성 전환":"Hold to switch polarity"} aria-pressed={held}
          onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setHeld(true)}} onLostPointerCapture={()=>setHeld(false)} onPointerUp={()=>setHeld(false)}
          onKeyDown={e=>{if(e.key===" "||e.key==="Enter")setHeld(true)}} onKeyUp={()=>setHeld(false)} onBlur={()=>setHeld(false)}>
          {held?"S":"N"}
        </button>
        <span>{held?(ko?"손을 떼면 N극":"Release for N"):(ko?"길게 눌러 S극으로 전환":"Press and hold for S")}</span>
      </div></div>
      <article><div className="rMode"><span>01 / SURVIVAL</span><h2>{ko?"어디까지 살아남을 수 있을까?":"How long can you last?"}</h2></div>
        <div><p>{ko?"점점 빨라지는 속도와 예측하기 어려운 장애물.":"The longer you survive, the faster it gets."}</p>
        <p>{ko?"벽을 피해 최대한 오래 살아남으며 자신의 최고 기록을 넘어보세요.":"Dodge incoming obstacles, collect gems, and chase your next high score. Just one more run might be the one that breaks your record."}</p></div>
      </article>
      <article><div className="rMode"><span>02 / ARCADE</span><h2>{ko?"25개의 스테이지에 도전하세요":"25 courses. 5 chapters."}</h2></div>
        <div><p>{ko?"5개의 챕터로 구성된 아케이드 모드에서 새로운 도전이 기다립니다.":"Take on Arcade Mode and discover a new challenge around every corner."}</p>
        <p>{ko?"움직이는 벽을 피하고, 슬라임을 타고 튀어 오르며 각 스테이지를 완주하세요. 스테이지마다 달라지는 패턴을 공략하는 재미를 느껴보세요.":"Slip through moving walls, bounce off slimes, and master tricky magnetic patterns. Every course puts your timing and reflexes to the test."}</p></div>
      </article>
      <article><div className="rMode"><span>03 / STARS</span><h2>{ko?"완주만으로는 부족하니까":"Go for all three stars"}</h2></div>
        <div><p>{ko?"각 스테이지에는 3개의 목표가 있습니다.":"Crossing the finish line is just the beginning."}</p>
        <ul>{goals.map(g=><li key={g}><strong>★</strong>{g}</li>)}</ul>
        <p>{ko?"75개의 별을 모두 모으고 특별한 보상을 획득하세요.":"Think you can collect all 75 stars? An exclusive reward awaits."}</p></div>
      </article>
      <article><div className="rMode"><span>04 / GARAGE</span><h2>{ko?"나만의 스타일로 즐기세요":"Make it yours"}</h2></div>
        <div><p>{ko?"플레이를 통해 모은 젬과 별로 다양한 아이템을 잠금 해제하세요.":"Earn gems and stars to unlock a collection of unique cosmetics."}</p>
        <ul>{(ko?["개성 넘치는 스킨","움직임을 따라 펼쳐지는 트레일","게임의 분위기를 바꾸는 배경 테마"]:["Skins that give your orb a whole new look","Trails that follow your every move","Themes that transform the world around you"]).map(x=><li key={x}><i/>{x}</li>)}</ul>
        <p>{ko?"자유롭게 조합해 나만의 POLA RUSH를 완성하세요.":"Mix and match to create your own signature style."}</p></div>
      </article>
    </section>
    <section className="rEnd"><h2>{ko?"이번에는 어디까지 갈 수 있을까요?":"One more run?"}</h2><Play locale={locale} placement="footer"/></section>
    <footer className="rWidth"><span>© Opolo · POLA RUSH</span><Link href={privacyPath(locale)}>{ko?"개인정보처리방침":"Privacy policy"}</Link><a href="mailto:opolo021@gmail.com">{ko?"문의":"Contact"}</a></footer>
  </main>;
}
