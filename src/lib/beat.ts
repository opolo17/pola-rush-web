export type Entry = {
  id: string
  who: string
  proof: string
  score: number
  version: string
  player: "new" | "returning" | "unknown"
  at: number
  status: "pending" | "approved" | "rejected"
}

export type Game = {
  id: string
  practice: boolean
  developer: number[]
  creator: number[]
  name: string
  target: number
  start: number
  end: number
}

export type Ledger = { entries: Entry[], closed?: number, cleaned?: boolean }

export function standings(entries: Entry[], target: number, creator: number[]) {
  const players = new Map<string, number>()
  const improved = new Set<string>()
  for (const e of entries) {
    const old = players.get(e.who)
    if (old !== undefined && old < e.score) improved.add(e.who)
    players.set(e.who, Math.max(old ?? 0, e.score))
  }
  const host = creator.some(score => score > target)
  const winners = [...players.values()].filter(score => score > target).length
  return { count: winners + Number(host), host, players: players.size, improved: improved.size }
}

export function report(game: Game, book: Ledger, now = Date.now()) {
  const approved = book.entries.filter(e => e.status === "approved")
  const visible = game.practice ? book.entries.filter(e => e.status !== "rejected") : approved
  const phase = !game.start ? "waiting" : book.closed ? "final" : now < game.start ? "soon" : now >= game.end ? "ended" : "open"
  return { ...game, phase, ...standings(visible, game.target, game.creator),
    verified: standings(approved, game.target, game.creator).count,
    closed: book.closed || null }
}

export type Board = ReturnType<typeof report>
