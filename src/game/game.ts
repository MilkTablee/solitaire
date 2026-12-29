import { createDeck, shuffle } from './cards.ts'
import { deal, type GameState } from './state.ts'

export interface Game {
    state: GameState
    past: GameState[]
}

export function newGame(): Game {
    return { state: deal(shuffle(createDeck())), past: [] }
}

export function play(game: Game, next: GameState | null): Game {
    if (!next) return game
    return { state: next, past: [...game.past, game.state] }
}

export function undo(game: Game): Game {
    const previous = game.past.at(-1)
    if (!previous) return game
    return { state: previous, past: game.past.slice(0, -1) }
}

export function isWon(state: GameState): boolean {
    return state.foundations.every((pile) => pile.length === 13)
}
