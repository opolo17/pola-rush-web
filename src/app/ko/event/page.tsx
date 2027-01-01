import { EventPage } from "@/components/EventPage"
import "@/app/event.css"

export const metadata = {
  title: "개발자를 이겨라 | POLA RUSH",
  description: "일반 모드에서 세 명이 개발자 기록을 넘으면 우리 팀 승리!",
  alternates: { languages: { en:"/event", ko:"/ko/event" } }
}

export default function Page() { return <EventPage locale="ko"/> }
