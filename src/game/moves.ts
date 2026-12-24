import type { Card } from './cards.ts'
import type { GameState } from './state.ts'

export type PileRef =
    | { kind: 'waste' }
    | { kind: 'foundation'; index: number }
    | { kind: 'tableau'; index: number }

function getPile(state: GameState, ref: PileRef): Card[] {
    if (ref.kind === 'waste') return state.waste
    if (ref.kind === 'foundation') return state.foundations[ref.index]
    return state.tableau[ref.index]
}

function replacePile(state: GameState, ref: PileRef, pile: Card[]): GameState {
    if (ref.kind === 'waste') return { ...state, waste: pile }
    if (ref.kind === 'foundation') {
        return { ...state, foundations: state.foundations.with(ref.index, pile) }
    }
    return { ...state, tableau: state.tableau.with(ref.index, pile) }
}

function isRed(card: Card): boolean {
    return card.suit === 'hearts' || card.suit === 'diamonds'
}

function fitsColumn(card: Card, column: Card[]): boolean {
    const top = column.at(-1)
    if (!top) return card.rank === 13
    return isRed(card) !== isRed(top) && card.rank === top.rank - 1
}

function fitsFoundation(card: Card, foundation: Card[]): boolean {
    const top = foundation.at(-1)
    if (!top) return card.rank === 1
    return card.suit === top.suit && card.rank === top.rank + 1
}

function flipTop(pile: Card[]): Card[] {
    const top = pile.at(-1)
    if (!top || top.faceUp) return pile
    return [...pile.slice(0, -1), { ...top, faceUp: true }]
}

export function moveCards(
    state: GameState,
    from: PileRef,
    count: number,
    to: PileRef,
): GameState | null {
    const source = getPile(state, from)
    const target = getPile(state, to)
    if (count < 1 || count > source.length) return null

    const moving = source.slice(-count)
    if (moving.some((card) => !card.faceUp)) return null
    if (count > 1 && (from.kind !== 'tableau' || to.kind !== 'tableau')) return null
    if (to.kind === 'waste') return null
    if (to.kind === 'tableau' && !fitsColumn(moving[0], target)) return null
    if (to.kind === 'foundation' && !fitsFoundation(moving[0], target)) return null

    const withoutCards = replacePile(state, from, flipTop(source.slice(0, -count)))
    return replacePile(withoutCards, to, [...target, ...moving])
}

export function drawFromStock(state: GameState): GameState | null {
    const card = state.stock.at(-1)
    if (card) {
        return {
            ...state,
            stock: state.stock.slice(0, -1),
            waste: [...state.waste, { ...card, faceUp: true }],
        }
    }
    if (state.waste.length === 0) return null
    return {
        ...state,
        stock: state.waste.map((used) => ({ ...used, faceUp: false })).reverse(),
        waste: [],
    }
}