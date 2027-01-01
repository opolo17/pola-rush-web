import { EventPage } from "@/components/EventPage"
import "@/app/event.css"

export const metadata = {
  title: "Beat the Dev | POLA RUSH",
  description: "Three players. One score to beat. Take on the developer in Normal mode.",
  alternates: { languages: { en:"/event", ko:"/ko/event" } }
}

export default function Page() { return <EventPage locale="en"/> }
