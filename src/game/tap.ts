import { SUITS } from './cards.ts'
import { getPile, moveCards, type PileRef } from './moves.ts'
import type { GameState } from './state.ts'

export function tapCards(state: GameState, from: PileRef, count: number): GameState | null {
    if (from.kind === 'foundation') return null

    const pile = getPile(state, from)
    const card = pile.at(-count)
    if (!card) return null

    const foundation = SUITS.indexOf(card.suit)
    const toFoundation = moveCards(state, from, count, { kind: 'foundation', index: foundation })
    if (toFoundation) return toFoundation

    const isWholeColumn = from.kind === 'tableau' && count === pile.length
    for (const [index, column] of state.tableau.entries()) {
        if (isWholeColumn && column.length === 0) continue
        const toColumn = moveCards(state, from, count, { kind: 'tableau', index })
        if (toColumn) return toColumn
    }
    return null
}