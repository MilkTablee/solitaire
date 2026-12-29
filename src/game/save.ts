import { RANKS, SUITS, type Card } from './cards.ts'
import type { Game } from './game.ts'
import type { GameState } from './state.ts'

const SAVE_KEY = 'solitaire-game'

function packCard({ suit, rank, faceUp }: Card): number {
    const number = SUITS.indexOf(suit) * 13 + rank
    return faceUp ? number : -number
}

function unpackCard(number: number): Card {
    const index = Math.abs(number) - 1
    return { suit: SUITS[Math.floor(index / 13)], rank: RANKS[index % 13], faceUp: number > 0 }
}

function packState({ stock, waste, foundations, tableau }: GameState): number[][] {
    return [stock, waste, ...foundations, ...tableau].map((pile) => pile.map(packCard))
}

function unpackState(piles: number[][]): GameState {
    const [stock, waste, ...rest] = piles.map((pile) => pile.map(unpackCard))
    return { stock, waste, foundations: rest.slice(0, 4), tableau: rest.slice(4) }
}

export function saveGame({ state, past }: Game): void {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify([...past, state].map(packState)))
    } catch (error) {
        console.warn('The game could not be saved', error)
    }
}

export function loadGame(): Game | null {
    try {
        const saved: number[][][] = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '[]')
        const states = saved.map(unpackState)
        const state = states.pop()
        return state ? { state, past: states } : null
    } catch {
        return null
    }
}
